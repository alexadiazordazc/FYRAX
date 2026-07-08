"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Upload,
  PenLine,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader } from "@/components/shared/loader";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ocrProvider, resolveMerchantFromOcr } from "@/services/ocr.service";
import { invoiceService } from "@/services/invoice.service";
import { MOCK_MERCHANTS } from "@/data/mock/merchants";
import type { TicketOcrData } from "@/types";

type Step = "upload" | "review" | "success";

/** Página para solicitar factura con OCR mock */
export default function RequestPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<Step>("upload");
  const [processing, setProcessing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [ocrData, setOcrData] = useState<TicketOcrData | null>(null);
  const [manualData, setManualData] = useState({
    merchantName: "",
    amount: "",
    purchaseDate: new Date().toISOString().split("T")[0],
  });

  const processFile = useCallback(async (file: File) => {
    setProcessing(true);
    setPreviewUrl(URL.createObjectURL(file));

    try {
      const data = await ocrProvider.extractTicketData(file);
      setOcrData(data);
      setStep("review");
    } finally {
      setProcessing(false);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith("image/")) processFile(file);
  };

  const handleManualSubmit = () => {
    setOcrData({
      merchantName: manualData.merchantName,
      amount: parseFloat(manualData.amount),
      purchaseDate: manualData.purchaseDate,
      confidence: 1,
    });
    setStep("review");
  };

  const handleConfirm = async () => {
    if (!ocrData) return;
    setSubmitting(true);

    const merchantId =
      resolveMerchantFromOcr(ocrData.merchantName) ?? MOCK_MERCHANTS[0].id;

    await invoiceService.requestInvoice("user1", {
      merchantId,
      amount: ocrData.amount,
      purchaseDate: ocrData.purchaseDate,
    });

    setSubmitting(false);
    setStep("success");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Solicitar factura</h1>
        <p className="text-muted-foreground mt-1">
          Sube tu ticket y FYRA se encargará del resto
        </p>
      </div>

      <AnimatePresence mode="wait">
        {step === "upload" && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <Tabs defaultValue="scan">
              <TabsList className="w-full">
                <TabsTrigger value="scan" className="flex-1">
                  <Camera className="h-4 w-4 mr-2" />
                  Escanear
                </TabsTrigger>
                <TabsTrigger value="upload" className="flex-1">
                  <Upload className="h-4 w-4 mr-2" />
                  Galería
                </TabsTrigger>
                <TabsTrigger value="manual" className="flex-1">
                  <PenLine className="h-4 w-4 mr-2" />
                  Manual
                </TabsTrigger>
              </TabsList>

              <TabsContent value="scan" className="mt-4">
                <DropZone
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  processing={processing}
                  previewUrl={previewUrl}
                  label="Toma una foto de tu ticket"
                />
              </TabsContent>

              <TabsContent value="upload" className="mt-4">
                <DropZone
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  processing={processing}
                  previewUrl={previewUrl}
                  label="Arrastra tu ticket aquí"
                />
              </TabsContent>

              <TabsContent value="manual" className="mt-4 space-y-4">
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <div className="space-y-2">
                      <Label>Comercio</Label>
                      <Input
                        placeholder="Ej. OXXO, Walmart..."
                        value={manualData.merchantName}
                        onChange={(e) =>
                          setManualData({ ...manualData, merchantName: e.target.value })
                        }
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Monto</Label>
                        <Input
                          type="number"
                          placeholder="0.00"
                          value={manualData.amount}
                          onChange={(e) =>
                            setManualData({ ...manualData, amount: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Fecha de compra</Label>
                        <Input
                          type="date"
                          value={manualData.purchaseDate}
                          onChange={(e) =>
                            setManualData({ ...manualData, purchaseDate: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <Button
                      className="w-full"
                      onClick={handleManualSubmit}
                      disabled={!manualData.merchantName || !manualData.amount}
                    >
                      Continuar
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleFileChange}
            />
          </motion.div>
        )}

        {step === "review" && ocrData && (
          <motion.div
            key="review"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-4"
          >
            {previewUrl && (
              <div className="rounded-xl overflow-hidden border max-h-48">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewUrl}
                  alt="Ticket"
                  className="w-full h-48 object-cover"
                />
              </div>
            )}

            <Card>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm text-fyra">
                  <CheckCircle2 className="h-4 w-4" />
                  Datos detectados ({Math.round(ocrData.confidence * 100)}% confianza)
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Comercio</p>
                    <p className="font-medium">{ocrData.merchantName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Monto</p>
                    <p className="font-medium">{formatCurrency(ocrData.amount)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Fecha</p>
                    <p className="font-medium">{formatDate(ocrData.purchaseDate)}</p>
                  </div>
                  {ocrData.ticketNumber && (
                    <div>
                      <p className="text-xs text-muted-foreground">No. ticket</p>
                      <p className="font-medium">{ocrData.ticketNumber}</p>
                    </div>
                  )}
                </div>

                <div className="flex items-start gap-2 text-sm text-muted-foreground bg-muted rounded-lg p-3">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  Verifica que los datos sean correctos antes de solicitar.
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setStep("upload")}>
                Volver
              </Button>
              <Button className="flex-1" onClick={handleConfirm} disabled={submitting}>
                {submitting ? <Loader size="sm" label="" /> : "Confirmar y solicitar"}
              </Button>
            </div>
          </motion.div>
        )}

        {step === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6 py-12"
          >
            <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-full bg-fyra/10">
              <CheckCircle2 className="h-8 w-8 text-fyra" />
            </div>
            <div>
              <h2 className="text-xl font-bold">¡Solicitud enviada!</h2>
              <p className="text-muted-foreground mt-2">
                Te notificaremos cuando tu factura esté lista en la billetera.
              </p>
            </div>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => { setStep("upload"); setOcrData(null); setPreviewUrl(null); }}>
                Nueva solicitud
              </Button>
              <Button onClick={() => router.push("/wallet")}>
                Ver billetera
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DropZone({
  onDrop,
  onClick,
  processing,
  previewUrl,
  label,
}: {
  onDrop: (e: React.DragEvent) => void;
  onClick: () => void;
  processing: boolean;
  previewUrl: string | null;
  label: string;
}) {
  return (
    <div
      onDrop={onDrop}
      onDragOver={(e) => e.preventDefault()}
      onClick={onClick}
      className="relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-muted-foreground/25 p-12 cursor-pointer hover:border-fyra/50 hover:bg-fyra/5 transition-all min-h-[240px]"
    >
      {processing ? (
        <Loader label="Procesando ticket..." />
      ) : previewUrl ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={previewUrl} alt="Preview" className="max-h-48 rounded-lg object-contain" />
      ) : (
        <>
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
            <Camera className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="font-medium">{label}</p>
          <p className="text-sm text-muted-foreground mt-1">
            JPG, PNG o HEIC · Máx. 10 MB
          </p>
        </>
      )}
    </div>
  );
}
