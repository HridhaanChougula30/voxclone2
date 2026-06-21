"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Download, Link2, RotateCw, Volume2, Wand2 } from "lucide-react"

const LANGUAGES = [
  "English", "Hindi", "Marathi", "Spanish", "French", 
  "German", "Portuguese", "Arabic", "Japanese", "Korean", "Chinese"
]

const EMOTIONS = [
  "Neutral", "Professional", "Friendly", "Excited", "Calm", "Narration"
]

export default function SpeechGenerationPage() {
  const [text, setText] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [hasGenerated, setHasGenerated] = useState(false)

  const handleGenerate = () => {
    if (!text) return
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      setHasGenerated(true)
    }, 2500)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Speech Generation</h1>
        <p className="text-muted-foreground mt-1">Convert text to lifelike speech using your custom voice profiles.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Editor Section */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass border-border/50 shadow-xl overflow-hidden">
            <div className="border-b border-border/50 bg-black/20 p-2 flex items-center justify-between">
              <Tabs defaultValue="text" className="w-full">
                <TabsList className="bg-transparent border-none">
                  <TabsTrigger value="text" className="data-[state=active]:bg-white/10">Plain Text</TabsTrigger>
                  <TabsTrigger value="ssml" className="data-[state=active]:bg-white/10">SSML</TabsTrigger>
                </TabsList>
              </Tabs>
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                Clear
              </Button>
            </div>
            <CardContent className="p-0">
              <Textarea
                placeholder="Type or paste your script here to generate speech..."
                className="min-h-[400px] border-0 focus-visible:ring-0 rounded-none bg-transparent resize-none p-6 text-lg leading-relaxed"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </CardContent>
            <div className="border-t border-border/50 p-4 bg-black/20 flex justify-between items-center text-sm text-muted-foreground">
              <span>{text.length} characters</span>
              <span>Est. duration: {Math.ceil(text.length / 15)} seconds</span>
            </div>
          </Card>

          {/* Player Section - Only visible after generation */}
          {hasGenerated && (
            <Card className="glass border-primary/30 shadow-lg shadow-primary/10">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <Button size="icon" className="h-14 w-14 rounded-full bg-primary text-primary-foreground shrink-0 hover:scale-105 transition-transform shadow-lg shadow-primary/30">
                    <Play className="w-6 h-6 ml-1" />
                  </Button>
                  
                  <div className="flex-1 w-full space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-medium text-primary">Generated Audio</span>
                      <span className="text-muted-foreground">0:00 / {Math.ceil(text.length / 15)}:00</span>
                    </div>
                    {/* Mock Audio Waveform */}
                    <div className="w-full h-8 flex items-center gap-[2px]">
                      {Array.from({ length: 60 }).map((_, i) => (
                        <div 
                          key={i} 
                          className="flex-1 bg-primary/40 rounded-full" 
                          style={{ height: `${Math.max(10, Math.random() * 100)}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
                    <Button variant="secondary" size="sm" className="flex-1"><Download className="w-4 h-4 mr-2"/> Download</Button>
                    <Button variant="outline" size="sm" className="flex-1"><Link2 className="w-4 h-4 mr-2"/> Share Link</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Controls Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="glass border-border/50">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-primary" /> Voice Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              <div className="space-y-3">
                <Label>Voice Profile</Label>
                <Select defaultValue="my-voice">
                  <SelectTrigger>
                    <SelectValue placeholder="Select a voice" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="my-voice">My Voice (Default)</SelectItem>
                    <SelectItem value="prof-narrator">Professional Narrator</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label>Language</Label>
                <Select defaultValue="English">
                  <SelectTrigger>
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    {LANGUAGES.map(lang => (
                      <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label>Emotion & Tone</Label>
                <div className="flex flex-wrap gap-2">
                  {EMOTIONS.map(emotion => (
                    <div 
                      key={emotion} 
                      className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors border ${
                        emotion === "Neutral" 
                          ? "bg-primary text-primary-foreground border-primary" 
                          : "bg-white/5 border-white/10 hover:border-white/30 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {emotion}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-border/50">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <Label>Speech Rate</Label>
                    <span className="text-xs text-muted-foreground">1.0x</span>
                  </div>
                  <Slider defaultValue={[1]} max={2} min={0.5} step={0.1} />
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <Label>Stability</Label>
                    <span className="text-xs text-muted-foreground">75%</span>
                  </div>
                  <Slider defaultValue={[75]} max={100} min={0} step={1} />
                </div>
              </div>

            </CardContent>
            <div className="p-4 border-t border-border/50 bg-black/20">
              <Button 
                className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/20" 
                onClick={handleGenerate}
                disabled={!text || isGenerating}
              >
                {isGenerating ? (
                  <span className="flex items-center gap-2">
                    <RotateCw className="w-5 h-5 animate-spin" /> Synthesizing...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Wand2 className="w-5 h-5" /> Generate Speech
                  </span>
                )}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
