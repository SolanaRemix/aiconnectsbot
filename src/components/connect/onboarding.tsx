import { useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { publishMyProfile, saveMyProfile, uploadMyPhoto } from "@/lib/connect/api";
import { COUNTRIES, GENDERS, GEO_MODES, INTENTIONS, INTERESTS, LANGUAGES, type SelfProfile } from "@/lib/connect/domain";
import { compressImage } from "@/lib/connect/images";
import { btnClass, useApp } from "./chrome";

const STEPS = 16;

export function Onboarding() {
  const { snapshot, reload } = useApp();
  const profile = snapshot?.profile ?? null;
  const navigate = useNavigate();
  const [step, setStep] = useState(() => firstStep(profile));
  const [pending, setPending] = useState(false);
  const [adult, setAdult] = useState(profile?.adultConfirmed ?? false);
  const [name, setName] = useState(profile?.displayName ?? "");
  const [dob, setDob] = useState(profile?.dateOfBirth ?? "");
  const [gender, setGender] = useState(profile?.gender ?? "");
  const [lookingFor, setLookingFor] = useState<string[]>(profile?.lookingFor ?? []);
  const [country, setCountry] = useState(profile?.country ?? "");
  const [city, setCity] = useState(profile?.city ?? "");
  const [bio, setBio] = useState(profile?.bio ?? "");
  const [interests, setInterests] = useState<string[]>(profile?.interests ?? []);
  const [languages, setLanguages] = useState<string[]>(profile?.languages ?? []);
  const [intentions, setIntentions] = useState<string[]>(profile?.intentions ?? []);
  const [geoMode, setGeoMode] = useState(profile?.geoMode ?? "anywhere");
  const [showCity, setShowCity] = useState(profile?.showCity ?? true);
  const [policies, setPolicies] = useState(profile?.policiesAccepted ?? false);
  const [referral, setReferral] = useState(() => (typeof window === "undefined" ? "" : sessionStorage.getItem("gc_ref") ?? ""));

  const title = useMemo(() => [
    "",
    "Adults only",
    "Your name",
    "Date of birth",
    "Gender",
    "Who you want to meet",
    "Country",
    "City or area",
    "Photos",
    "Introduction",
    "Interests",
    "Languages",
    "Intention",
    "Distance",
    "Privacy",
    "Policies",
    "Publish",
  ][step], [step]);

  async function save(partial: Parameters<typeof saveMyProfile>[0]["data"]) {
    setPending(true);
    const result = await saveMyProfile({ data: partial });
    setPending(false);
    if (!result.ok) {
      toast.error(result.error);
      return false;
    }
    await reload();
    return true;
  }

  async function next() {
    if (step === 1) {
      if (!adult) return toast.error("Confirm that you are 18 or older.");
      setStep(2);
      return;
    }
    if (step === 4) {
      const ok = await save({ displayName: name, dateOfBirth: dob, gender, adultConfirmed: true });
      if (ok) setStep(5);
      return;
    }
    if (step === 5 && !(await save({ lookingFor }))) return;
    if (step === 6 && !(await save({ country }))) return;
    if (step === 7 && !(await save({ city }))) return;
    if (step === 9 && !(await save({ bio }))) return;
    if (step === 10 && !(await save({ interests }))) return;
    if (step === 11 && !(await save({ languages }))) return;
    if (step === 12 && !(await save({ intentions }))) return;
    if (step === 13 && !(await save({ geoMode }))) return;
    if (step === 14 && !(await save({ showCity }))) return;
    if (step === 15 && !(await save({ acceptPolicies: policies || undefined }))) return;
    if (step < 16) setStep(step + 1);
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-muted">Step {step} of {STEPS}</p>
        <div className="mt-2 h-1 rounded-full bg-surface">
          <div className="h-1 rounded-full bg-primary" style={{ width: `${(step / STEPS) * 100}%` }} />
        </div>
        <h1 className="mt-4 text-3xl">{title}</h1>
      </div>
      <div className="glass space-y-4 rounded-card p-4">
        {step === 1 ? (
          <label className="flex min-h-11 items-start gap-3 text-sm">
            <input type="checkbox" checked={adult} onChange={(event) => setAdult(event.target.checked)} />
            I am 18 or older. A checkbox is not an identity document. Places that require stronger age checks are not launched yet.
          </label>
        ) : null}
        {step === 2 ? <Field label="Display name" value={name} onChange={setName} /> : null}
        {step === 3 ? (
          <>
            <Field label="Date of birth" type="date" value={dob} onChange={setDob} />
            <p className="text-sm text-muted">We store this to calculate your age. Your full date of birth is never shown.</p>
          </>
        ) : null}
        {step === 4 ? <Choices options={GENDERS} value={gender ? [gender] : []} single onChange={(values) => setGender(values[0] ?? "")} /> : null}
        {step === 5 ? <Choices options={GENDERS} value={lookingFor} onChange={setLookingFor} /> : null}
        {step === 6 ? (
          <label className="block text-sm">Country
            <select className="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-3" value={country} onChange={(event) => setCountry(event.target.value)}>
              <option value="">Select</option>
              {COUNTRIES.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        ) : null}
        {step === 7 ? <Field label="City or general area" value={city} onChange={setCity} /> : null}
        {step === 8 ? (
          <div className="space-y-3">
            <p className="text-sm text-muted">{profile?.photos.length ?? 0} of 4 photos. At least one is required.</p>
            <input
              className="block w-full text-sm"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                try {
                  const dataUrl = await compressImage(file);
                  const result = await uploadMyPhoto({ data: { dataUrl } });
                  if (!result.ok) toast.error(result.error);
                  else reload();
                } catch (error) {
                  toast.error(error instanceof Error ? error.message : "Could not add that photo.");
                }
              }}
            />
          </div>
        ) : null}
        {step === 9 ? <Field label="Introduction" value={bio} onChange={setBio} area /> : null}
        {step === 10 ? <ChipPick options={INTERESTS} value={interests} onChange={setInterests} /> : null}
        {step === 11 ? <ChipPick options={LANGUAGES} value={languages} onChange={setLanguages} /> : null}
        {step === 12 ? <Choices options={INTENTIONS} value={intentions} onChange={setIntentions} /> : null}
        {step === 13 ? <Choices options={GEO_MODES} value={[geoMode]} single onChange={(values) => setGeoMode((values[0] as typeof geoMode) || "anywhere")} /> : null}
        {step === 14 ? (
          <label className="flex min-h-11 items-center gap-3 text-sm">
            <input type="checkbox" checked={showCity} onChange={(event) => setShowCity(event.target.checked)} />
            Show my city. Your coordinates are never collected.
          </label>
        ) : null}
        {step === 15 ? (
          <label className="flex min-h-11 items-start gap-3 text-sm">
            <input type="checkbox" checked={policies} onChange={(event) => setPolicies(event.target.checked)} />
            I accept the privacy policy, terms, and community guidelines. They still need legal review before a public launch.
          </label>
        ) : null}
        {step === 16 ? (
          <div className="space-y-3 text-sm text-muted">
            <p>Publishing runs a text check. Links, payment asks, and minor-related wording go to human review instead of the deck.</p>
            <Field label="Referral code, optional" value={referral} onChange={setReferral} />
            <button
              type="button"
              className={btnClass()}
              disabled={pending}
              onClick={async () => {
                setPending(true);
                const result = await publishMyProfile({ data: { referralCode: referral } });
                setPending(false);
                if (!result.ok) toast.error(result.error);
                else {
                  toast.success(result.data.moderationStatus === "review" ? "Published and held for review." : "Profile published.");
                  await reload();
                  navigate({ to: "/app" });
                }
              }}
            >
              Publish profile
            </button>
          </div>
        ) : null}
        <div className="flex gap-2">
          {step > 1 ? <button type="button" className={btnClass("ghost")} onClick={() => setStep(step - 1)}>Back</button> : null}
          {step < 16 ? <button type="button" className={btnClass()} disabled={pending} onClick={next}>Continue</button> : null}
          {step === 14 ? <button type="button" className={btnClass("ghost")} onClick={() => setStep(15)}>Skip</button> : null}
        </div>
      </div>
    </div>
  );
}

function firstStep(profile: SelfProfile | null) {
  if (!profile?.adultConfirmed) return 1;
  if (!profile.displayName) return 2;
  if (!profile.dateOfBirth) return 3;
  if (!profile.gender) return 4;
  if (!profile.lookingFor.length) return 5;
  if (!profile.country) return 6;
  if (!profile.city) return 7;
  if (!profile.photos.length) return 8;
  if (profile.bio.trim().length < 40) return 9;
  if (profile.interests.length < 3) return 10;
  if (!profile.languages.length) return 11;
  if (!profile.intentions.length) return 12;
  if (!profile.policiesAccepted) return 15;
  return 16;
}

function Field({ label, value, onChange, type = "text", area = false }: { label: string; value: string; onChange: (value: string) => void; type?: string; area?: boolean }) {
  const className = "mt-1 w-full rounded-xl border border-line bg-bg px-3 py-3";
  return (
    <label className="block text-sm">{label}
      {area ? <textarea className={className} rows={5} value={value} onChange={(event) => onChange(event.target.value)} /> : <input className={className} type={type} value={value} onChange={(event) => onChange(event.target.value)} />}
    </label>
  );
}

function Choices({ options, value, onChange, single = false }: { options: readonly { id: string; label: string }[]; value: string[]; onChange: (value: string[]) => void; single?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = value.includes(option.id);
        return (
          <button
            key={option.id}
            type="button"
            className={active ? btnClass() : btnClass("ghost")}
            onClick={() => onChange(single ? [option.id] : active ? value.filter((item) => item !== option.id) : [...value, option.id])}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

function ChipPick({ options, value, onChange }: { options: readonly string[]; value: string[]; onChange: (value: string[]) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = value.includes(option);
        return (
          <button key={option} type="button" className={active ? btnClass() : btnClass("ghost")} onClick={() => onChange(active ? value.filter((item) => item !== option) : [...value, option])}>
            {option}
          </button>
        );
      })}
    </div>
  );
}
