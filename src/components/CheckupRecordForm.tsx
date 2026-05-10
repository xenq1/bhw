import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Alert, AlertDescription } from "./ui/alert";
import {
  ArrowLeft,
  Heart,
  Scale,
  Calendar,
  AlertCircle,
  User,
  Stethoscope,
} from "lucide-react";
import { Mother, PregnancyRecord } from "../App";

interface CheckupRecordFormProps {
  mother: Mother;
  onBack: () => void;
  onSaveRecord: (record: Omit<PregnancyRecord, "id">) => void;
}

export function CheckupRecordForm({
  mother,
  onBack,
  onSaveRecord,
}: CheckupRecordFormProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    gestationalWeek: "",
    bloodPressure: "",
    weight: "",
    notes: "",
    riskAssessment: "low" as "low" | "high",
    nextAppointment: "",
    providerSignature: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>(
    {},
  );

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    if (
      !formData.gestationalWeek ||
      isNaN(Number(formData.gestationalWeek))
    ) {
      newErrors.gestationalWeek =
        "Valid gestational week is required";
    } else if (
      Number(formData.gestationalWeek) < 1 ||
      Number(formData.gestationalWeek) > 42
    ) {
      newErrors.gestationalWeek =
        "Gestational week must be between 1 and 42";
    }

    if (formData.weight && isNaN(Number(formData.weight))) {
      newErrors.weight = "Weight must be a valid number";
    }

    if (!formData.providerSignature.trim()) {
      newErrors.providerSignature =
        "Provider signature is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const record: Omit<PregnancyRecord, "id"> = {
      date: formData.date,
      type: "prenatal",
      gestationalWeek: Number(formData.gestationalWeek),
      bloodPressure: formData.bloodPressure || undefined,
      weight: formData.weight
        ? Number(formData.weight)
        : undefined,
      notes: formData.notes || undefined,
      provider: formData.providerSignature,
    };

    onSaveRecord(record);
  };

  const getWeeksInCebuano = (weeks: string) => {
    if (!weeks || isNaN(Number(weeks))) return "";
    return `Ika-${weeks} na semana`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          onClick={onBack}
          className="p-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            Maternal Health
          </h2>
          <p className="text-gray-600">Check-up Record</p>
        </div>
      </div>

      {/* Mother Info Summary */}
      <Card className="border-l-4 border-l-pink-500">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-pink-100 rounded-full">
              <Heart className="h-5 w-5 text-pink-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">
                {mother.firstName} {mother.lastName}
              </p>
              <p className="text-sm text-gray-600">
                Pregnancy #{mother.pregnancyNumber}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Check-up Record Form */}
      <Card className="shadow-lg">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-pink-50 border-b">
          <CardTitle className="flex items-center space-x-2 text-blue-900">
            <Stethoscope className="h-5 w-5" />
            <span>Prenatal Check-up Record</span>
          </CardTitle>
          <CardDescription className="text-blue-700">
            Complete maternal health assessment and care
            documentation
          </CardDescription>
        </CardHeader>

        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Info Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Basic Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* AOG */}
                <div className="space-y-2">
                  <Label
                    htmlFor="gestationalWeek"
                    className="text-gray-700"
                  >
                    AOG (Weeks of Pregnancy)
                  </Label>
                  <Input
                    id="gestationalWeek"
                    type="number"
                    min="1"
                    max="42"
                    value={formData.gestationalWeek}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        gestationalWeek: e.target.value,
                      })
                    }
                    placeholder="Enter weeks..."
                    className={
                      errors.gestationalWeek
                        ? "border-red-500"
                        : ""
                    }
                  />
                  {formData.gestationalWeek &&
                    !errors.gestationalWeek && (
                      <p className="text-sm text-blue-600 italic">
                        {getWeeksInCebuano(
                          formData.gestationalWeek,
                        )}
                      </p>
                    )}
                  {errors.gestationalWeek && (
                    <p className="text-sm text-red-600">
                      {errors.gestationalWeek}
                    </p>
                  )}
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <Label
                    htmlFor="date"
                    className="text-gray-700 flex items-center space-x-2"
                  >
                    <Calendar className="h-4 w-4" />
                    <span>Petsa (Date)</span>
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        date: e.target.value,
                      })
                    }
                    className={
                      errors.date ? "border-red-500" : ""
                    }
                  />
                  {errors.date && (
                    <p className="text-sm text-red-600">
                      {errors.date}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Vital Signs Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Vital Signs
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Blood Pressure */}
                <div className="space-y-2">
                  <Label
                    htmlFor="bloodPressure"
                    className="text-gray-700 flex items-center space-x-2"
                  >
                    <Heart className="h-4 w-4 text-red-500" />
                    <span>Blood Pressure (mmHg)</span>
                  </Label>
                  <Input
                    id="bloodPressure"
                    type="text"
                    value={formData.bloodPressure}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        bloodPressure: e.target.value,
                      })
                    }
                    placeholder="e.g., 120/80"
                    className="focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                {/* Weight */}
                <div className="space-y-2">
                  <Label
                    htmlFor="weight"
                    className="text-gray-700 flex items-center space-x-2"
                  >
                    <Scale className="h-4 w-4 text-blue-500" />
                    <span>Weight (kg)</span>
                  </Label>
                  <Input
                    id="weight"
                    type="number"
                    step="0.1"
                    min="0"
                    value={formData.weight}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        weight: e.target.value,
                      })
                    }
                    placeholder="e.g., 65.5"
                    className={`focus:ring-blue-500 focus:border-blue-500 ${errors.weight ? "border-red-500" : ""}`}
                  />
                  {errors.weight && (
                    <p className="text-sm text-red-600">
                      {errors.weight}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Doctor/Nurse/Midwife Notes */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Clinical Notes
              </h3>

              <div className="space-y-2">
                <Label
                  htmlFor="notes"
                  className="text-gray-700"
                >
                  Mga pahabilin sa doktor/nurse/midwife
                </Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      notes: e.target.value,
                    })
                  }
                  placeholder="Enter medical advice, observations, or reminders..."
                  rows={4}
                  className="resize-none"
                />
              </div>
            </div>

            {/* Pregnancy Risk Assessment */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Pregnancy Risk Assessment
              </h3>

              <RadioGroup
                value={formData.riskAssessment}
                onValueChange={(value) =>
                  setFormData({
                    ...formData,
                    riskAssessment: value as "low" | "high",
                  })
                }
                className="space-y-3"
              >
                <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-green-50 transition-colors">
                  <RadioGroupItem value="low" id="low-risk" />
                  <Label
                    htmlFor="low-risk"
                    className="flex-1 cursor-pointer text-green-700"
                  >
                    Dili delikado (Low Risk)
                  </Label>
                </div>
                <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-orange-50 transition-colors">
                  <RadioGroupItem value="high" id="high-risk" />
                  <Label
                    htmlFor="high-risk"
                    className="flex-1 cursor-pointer text-orange-700"
                  >
                    Delikado (High Risk)
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Important Reminder Notice */}
            <Alert className="border-orange-200 bg-orange-50">
              <AlertCircle className="h-4 w-4 text-orange-600" />
              <AlertDescription className="text-orange-800">
                <strong>Importante nga Pahinumdom:</strong> Ang
                kahimtang sa pagmabdos pwede mausab. Importante
                ang regular nga pagpakonsulta para sa padayon
                nga pagsubay ug pag-atiman.
              </AlertDescription>
            </Alert>

            {/* Next Appointment & Signature */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                Follow-up & Authorization
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Next Appointment */}
                <div className="space-y-2">
                  <Label
                    htmlFor="nextAppointment"
                    className="text-gray-700"
                  >
                    Balik sa (Next Visit Date)
                  </Label>
                  <Input
                    id="nextAppointment"
                    type="date"
                    value={formData.nextAppointment}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        nextAppointment: e.target.value,
                      })
                    }
                    min={formData.date}
                  />
                  <p className="text-xs text-gray-500 underline">
                    (petsa sa sunod nga check-up)
                  </p>
                </div>

                {/* Provider Signature */}
                <div className="space-y-2">
                  <Label
                    htmlFor="providerSignature"
                    className="text-gray-700 flex items-center space-x-2"
                  >
                    <User className="h-4 w-4" />
                    <span>Pirma sa doktor/nurse/midwife</span>
                  </Label>
                  <Input
                    id="providerSignature"
                    type="text"
                    value={formData.providerSignature}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        providerSignature: e.target.value,
                      })
                    }
                    placeholder="Enter provider name..."
                    className={
                      errors.providerSignature
                        ? "border-red-500"
                        : ""
                    }
                  />
                  {errors.providerSignature && (
                    <p className="text-sm text-red-600">
                      {errors.providerSignature}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex space-x-4 pt-6 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={onBack}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-gradient-to-r from-blue-600 to-pink-600 hover:from-blue-700 hover:to-pink-700"
              >
                Save Check-up Record
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}