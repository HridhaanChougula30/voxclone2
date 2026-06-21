"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Mic, Square, CheckCircle2, AlertCircle, ArrowRight, Play } from "lucide-react"

export default function VoiceEnrollmentPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [consent, setConsent] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [recordProgress, setRecordProgress] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleStartRecording = () => {
    setIsRecording(true)
    // Mock recording progress
    const interval = setInterval(() => {
      setRecordProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsRecording(false)
          return 100
        }
        return prev + 2
      })
    }, 100)
  }

  const handleStopRecording = () => {
    setIsRecording(false)
  }

  const handleGenerateProfile = () => {
    setStep(3)
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
    }, 3000)
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Voice Enrollment Studio</h1>
        <p className="text-muted-foreground">Train a custom AI voice model from your own voice.</p>
        
        <div className="flex justify-center items-center gap-4 mt-8 mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= s ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'}`}>
                {s}
              </div>
              {s < 3 && <div className={`w-12 h-1 mx-2 rounded-full ${step > s ? 'bg-primary' : 'bg-secondary'}`} />}
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <Card className="glass border-border/50 shadow-xl shadow-black/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-primary" /> Consent & Verification
                </CardTitle>
                <CardDescription>We require explicit consent before generating a voice model.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 flex gap-4">
                  <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div className="text-sm text-muted-foreground leading-relaxed">
                    By proceeding, you confirm that you are the owner of the voice being recorded, or you have explicit legal permission from the voice owner. The generated voice profile will be linked to your account and securely stored.
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Checkbox id="consent" checked={consent} onCheckedChange={(c) => setConsent(c as boolean)} />
                  <Label htmlFor="consent" className="text-sm font-normal leading-snug cursor-pointer">
                    I confirm that I am the owner of this voice and I consent to VoiceClone AI Studio processing my voice data to create a synthetic voice model.
                  </Label>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button disabled={!consent} onClick={() => setStep(2)} className="bg-primary hover:bg-primary/90">
                  Continue <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <Card className="glass border-border/50 shadow-xl shadow-black/20">
              <CardHeader>
                <CardTitle>Sample Reading</CardTitle>
                <CardDescription>Read the passage below clearly and naturally.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="p-6 rounded-xl bg-white/5 border border-white/10 font-medium text-lg leading-relaxed text-center">
                  "The quick brown fox jumps over the lazy dog. In a world where artificial intelligence bridges the gap between imagination and reality, my voice becomes a digital symphony, echoing across languages and borders."
                </div>

                <div className="flex flex-col items-center gap-6">
                  {/* Mock Waveform */}
                  <div className="w-full h-24 bg-black/20 rounded-lg border border-white/5 flex items-center justify-center overflow-hidden relative">
                    {isRecording ? (
                      <div className="flex items-end justify-center gap-1 h-12 w-full px-4">
                        {Array.from({ length: 40 }).map((_, i) => (
                          <motion.div
                            key={i}
                            className="w-2 bg-primary rounded-t-sm"
                            animate={{ height: ["10%", "100%", "20%", "80%", "10%"] }}
                            transition={{ duration: Math.random() * 0.5 + 0.5, repeat: Infinity, repeatType: "mirror" }}
                          />
                        ))}
                      </div>
                    ) : recordProgress > 0 ? (
                      <div className="text-muted-foreground text-sm flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-500" /> Recording Complete
                      </div>
                    ) : (
                      <div className="text-muted-foreground text-sm">Waiting for audio input...</div>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    {!isRecording && recordProgress === 0 ? (
                      <Button size="lg" onClick={handleStartRecording} className="rounded-full w-16 h-16 bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/20 text-white">
                        <Mic className="w-6 h-6" />
                      </Button>
                    ) : isRecording ? (
                      <Button size="lg" onClick={handleStopRecording} className="rounded-full w-16 h-16 bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700">
                        <Square className="w-6 h-6 fill-current" />
                      </Button>
                    ) : (
                      <div className="flex gap-4">
                        <Button variant="outline" onClick={() => setRecordProgress(0)}>Re-record</Button>
                        <Button variant="secondary" className="gap-2"><Play className="w-4 h-4" /> Playback</Button>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t border-border/50 pt-6">
                <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                <Button disabled={recordProgress < 100} onClick={handleGenerateProfile} className="bg-primary">
                  Generate Profile <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="step3" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="glass border-border/50 shadow-2xl shadow-primary/10 overflow-hidden relative">
              {isProcessing ? (
                <CardContent className="pt-12 pb-12 flex flex-col items-center justify-center min-h-[400px]">
                  <div className="relative w-32 h-32 mb-8">
                    <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-ping"></div>
                    <div className="absolute inset-2 border-4 border-primary/40 rounded-full animate-spin border-t-primary"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Mic className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Analyzing Voice Embeddings</h3>
                  <p className="text-muted-foreground text-center max-w-sm">
                    Our neural networks are extracting your unique acoustic features to map your digital voice profile...
                  </p>
                </CardContent>
              ) : (
                <>
                  <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-green-400 to-emerald-500" />
                  <CardContent className="pt-12 pb-8 flex flex-col items-center text-center">
                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Voice Profile Created!</h3>
                    <p className="text-muted-foreground mb-8">Your digital voice is ready to use.</p>

                    <div className="w-full max-w-sm bg-white/5 border border-white/10 rounded-xl p-4 text-left space-y-3 mb-8">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Profile Name</span>
                        <span className="font-medium">My Voice (Default)</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Quality Score</span>
                        <span className="font-medium text-green-400">98% Excellent</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Base Language</span>
                        <span className="font-medium">English</span>
                      </div>
                    </div>

                    <div className="flex gap-4 w-full max-w-sm">
                      <Button variant="outline" className="flex-1" onClick={() => window.location.href = "/dashboard"}>
                        Go to Dashboard
                      </Button>
                      <Button className="flex-1 bg-primary hover:bg-primary/90" onClick={() => window.location.href = "/studio/generate"}>
                        Try it now
                      </Button>
                    </div>
                  </CardContent>
                </>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ShieldCheck(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
