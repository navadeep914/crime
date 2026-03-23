import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  CrimeInput,
  ALL_DISTRICTS,
  ALL_LOCATIONS,
  DAYS_OF_WEEK,
} from "@/services/predictionService";
import { Loader2, Search } from "lucide-react";

interface CrimeFormProps {
  onSubmit: (input: CrimeInput) => void;
  isLoading: boolean;
}

const CrimeForm = ({ onSubmit, isLoading }: CrimeFormProps) => {
  const [hour, setHour] = useState("14");
  const [month, setMonth] = useState("7");
  const [dayOfWeek, setDayOfWeek] = useState("3");
  const [district, setDistrict] = useState("11");
  const [locationDescription, setLocationDescription] = useState("STREET");
  const [domestic, setDomestic] = useState(false);
  const [beat, setBeat] = useState("1134");
  const [ward, setWard] = useState("28");
  const [latitude, setLatitude] = useState("41.8781");
  const [longitude, setLongitude] = useState("-87.6298");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      hour: parseInt(hour),
      month: parseInt(month),
      dayOfWeek: parseInt(dayOfWeek),
      district: parseInt(district),
      locationDescription,
      domestic,
      beat: parseInt(beat),
      ward: parseInt(ward),
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
    });
  };

  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December",
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <h2 className="text-lg font-bold tracking-tight text-foreground">
          Incident Details
        </h2>
        <p className="text-sm text-muted-foreground">
          Enter the parameters of the crime incident to predict its category.
        </p>
      </div>

      {/* Time & Date Row */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Hour (0–23)
          </Label>
          <Select value={hour} onValueChange={setHour}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: 24 }, (_, i) => (
                <SelectItem key={i} value={String(i)}>
                  {String(i).padStart(2, "0")}:00
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Month
          </Label>
          <Select value={month} onValueChange={setMonth}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {months.map((m, i) => (
                <SelectItem key={i} value={String(i + 1)}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Day of Week */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Day of Week
        </Label>
        <Select value={dayOfWeek} onValueChange={setDayOfWeek}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DAYS_OF_WEEK.map((d, i) => (
              <SelectItem key={i} value={String(i)}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* District & Location */}
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            District
          </Label>
          <Select value={district} onValueChange={setDistrict}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ALL_DISTRICTS.map((d) => (
                <SelectItem key={d} value={String(d)}>
                  District {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Ward
          </Label>
          <Input
            type="number"
            min={1}
            max={50}
            value={ward}
            onChange={(e) => setWard(e.target.value)}
          />
        </div>
      </div>

      {/* Location Description */}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Location Type
        </Label>
        <Select value={locationDescription} onValueChange={setLocationDescription}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ALL_LOCATIONS.map((l) => (
              <SelectItem key={l} value={l}>
                {l}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Beat & Coordinates */}
      <div className="grid grid-cols-3 gap-3">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Beat
          </Label>
          <Input
            type="number"
            value={beat}
            onChange={(e) => setBeat(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Latitude
          </Label>
          <Input
            type="number"
            step="0.0001"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
            className="font-mono text-xs"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Longitude
          </Label>
          <Input
            type="number"
            step="0.0001"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
            className="font-mono text-xs"
          />
        </div>
      </div>

      {/* Domestic */}
      <div className="flex items-center justify-between rounded-md border border-border bg-secondary/50 px-4 py-3">
        <div>
          <Label className="text-sm font-medium text-foreground">Domestic Incident</Label>
          <p className="text-xs text-muted-foreground">Was this a domestic-related incident?</p>
        </div>
        <Switch checked={domestic} onCheckedChange={setDomestic} />
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full h-11 text-sm font-semibold tracking-wide"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            <Search className="mr-2 h-4 w-4" />
            Predict Crime Category
          </>
        )}
      </Button>
    </form>
  );
};

export default CrimeForm;
