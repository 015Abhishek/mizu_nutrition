CREATE TABLE public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  mobile_number text NOT NULL,
  email text,
  service_interest text,
  consultation_type text NOT NULL,
  preferred_date date,
  message text,
  privacy_consent boolean NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.enquiries TO service_role;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
CREATE INDEX enquiries_mobile_created_idx ON public.enquiries (mobile_number, created_at DESC);

CREATE TABLE public.appointment_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  mobile_number text NOT NULL,
  email text,
  selected_service text NOT NULL,
  consultation_type text NOT NULL,
  preferred_date date NOT NULL,
  preferred_time text NOT NULL,
  notes text,
  privacy_consent boolean NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.appointment_requests TO service_role;
ALTER TABLE public.appointment_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX appointment_requests_mobile_created_idx ON public.appointment_requests (mobile_number, created_at DESC);

CREATE FUNCTION public.submit_enquiry(
  _full_name text, _mobile_number text, _email text, _service_interest text,
  _consultation_type text, _preferred_date date, _message text, _privacy_consent boolean
) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _today date := (now() AT TIME ZONE 'Asia/Kolkata')::date;
BEGIN
  IF _privacy_consent IS NOT TRUE
     OR _full_name IS NULL OR length(btrim(_full_name)) NOT BETWEEN 2 AND 100
     OR _mobile_number IS NULL OR _mobile_number !~ '^[6-9][0-9]{9}$'
     OR _consultation_type IS NULL OR _consultation_type NOT IN ('online', 'clinic')
     OR length(coalesce(_email, '')) > 255
     OR length(coalesce(_service_interest, '')) > 120
     OR length(coalesce(_message, '')) > 1000
     OR (_preferred_date IS NOT NULL AND _preferred_date < _today) THEN
    RETURN 'invalid';
  END IF;
  IF EXISTS (SELECT 1 FROM public.enquiries WHERE mobile_number = _mobile_number AND created_at > now() - interval '2 minutes') THEN
    RETURN 'duplicate';
  END IF;
  IF (SELECT count(*) FROM public.enquiries WHERE mobile_number = _mobile_number AND created_at > now() - interval '1 hour') >= 5 THEN
    RETURN 'rate_limited';
  END IF;
  INSERT INTO public.enquiries (full_name, mobile_number, email, service_interest, consultation_type, preferred_date, message, privacy_consent)
  VALUES (btrim(_full_name), _mobile_number, nullif(btrim(coalesce(_email, '')), ''), nullif(btrim(coalesce(_service_interest, '')), ''),
          _consultation_type, _preferred_date, nullif(btrim(coalesce(_message, '')), ''), true);
  RETURN 'ok';
END $$;

CREATE FUNCTION public.submit_appointment_request(
  _full_name text, _mobile_number text, _email text, _selected_service text,
  _consultation_type text, _preferred_date date, _preferred_time text, _notes text, _privacy_consent boolean
) RETURNS text
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  _today date := (now() AT TIME ZONE 'Asia/Kolkata')::date;
BEGIN
  IF _privacy_consent IS NOT TRUE
     OR _full_name IS NULL OR length(btrim(_full_name)) NOT BETWEEN 2 AND 100
     OR _mobile_number IS NULL OR _mobile_number !~ '^[6-9][0-9]{9}$'
     OR _consultation_type IS NULL OR _consultation_type NOT IN ('online', 'clinic')
     OR _selected_service IS NULL OR length(btrim(_selected_service)) NOT BETWEEN 1 AND 120
     OR _preferred_time IS NULL OR length(btrim(_preferred_time)) NOT BETWEEN 1 AND 40
     OR _preferred_date IS NULL OR _preferred_date < _today
     OR length(coalesce(_email, '')) > 255
     OR length(coalesce(_notes, '')) > 1000 THEN
    RETURN 'invalid';
  END IF;
  IF EXISTS (SELECT 1 FROM public.appointment_requests WHERE mobile_number = _mobile_number AND created_at > now() - interval '2 minutes') THEN
    RETURN 'duplicate';
  END IF;
  IF (SELECT count(*) FROM public.appointment_requests WHERE mobile_number = _mobile_number AND created_at > now() - interval '1 hour') >= 5 THEN
    RETURN 'rate_limited';
  END IF;
  INSERT INTO public.appointment_requests (full_name, mobile_number, email, selected_service, consultation_type, preferred_date, preferred_time, notes, privacy_consent)
  VALUES (btrim(_full_name), _mobile_number, nullif(btrim(coalesce(_email, '')), ''), btrim(_selected_service),
          _consultation_type, _preferred_date, btrim(_preferred_time), nullif(btrim(coalesce(_notes, '')), ''), true);
  RETURN 'ok';
END $$;

REVOKE EXECUTE ON FUNCTION public.submit_enquiry(text, text, text, text, text, date, text, boolean) FROM public;
REVOKE EXECUTE ON FUNCTION public.submit_appointment_request(text, text, text, text, text, date, text, text, boolean) FROM public;
GRANT EXECUTE ON FUNCTION public.submit_enquiry(text, text, text, text, text, date, text, boolean) TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.submit_appointment_request(text, text, text, text, text, date, text, text, boolean) TO anon, authenticated, service_role;