"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Plus, Play, MoreVertical, Edit2, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"

const MOCK_PROFILES = [
  { id: 1, name: "Professional Narration", language: "English (US)", duration: "2m 14s", date: "Oct 12, 2023" },
  { id: 2, name: "Casual Conversational", language: "Spanish", duration: "1m 45s", date: "Nov 05, 2023" },
]

const MOCK_HISTORY = [
  { id: 1, text: "Welcome to the new VoiceClone AI...", lang: "English", duration: "0:12", date: "Today, 10:42 AM" },
  { id: 2, text: "Bienvenido a la nueva plataforma...", lang: "Spanish", duration: "0:14", date: "Yesterday, 3:15 PM" },
  { id: 3, text: "Our quarterly earnings have exceeded...", lang: "English", duration: "1:45", date: "Oct 28, 2023" },
]

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage your voice profiles and generation history.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/studio/enroll">
            <Button variant="outline" className="gap-2">
              <Plus className="w-4 h-4" /> New Voice Profile
            </Button>
          </Link>
          <Link href="/studio/generate">
            <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
              <Play className="w-4 h-4" /> Generate Speech
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Card className="glass border-border/50">
            <CardHeader>
              <CardTitle>Voice Profiles</CardTitle>
              <CardDescription>Your trained AI voice models</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {MOCK_PROFILES.map(profile => (
                <div key={profile.id} className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between group hover:border-primary/50 transition-colors">
                  <div>
                    <h4 className="font-medium text-sm">{profile.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{profile.language} • {profile.duration}</p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem><Edit2 className="w-4 h-4 mr-2" /> Edit</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive focus:bg-destructive/10"><Trash2 className="w-4 h-4 mr-2" /> Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
              
              <Link href="/studio/enroll" className="block">
                <Button variant="ghost" className="w-full border border-dashed border-border/50 h-auto py-4 text-muted-foreground hover:text-foreground">
                  <Plus className="w-4 h-4 mr-2" /> Add New Profile
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card className="glass border-border/50 h-full">
            <CardHeader>
              <CardTitle>Recent Generations</CardTitle>
              <CardDescription>History of your synthesized audio</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-border/50 hover:bg-transparent">
                    <TableHead>Text Snippet</TableHead>
                    <TableHead>Language</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_HISTORY.map((item) => (
                    <TableRow key={item.id} className="border-border/10 hover:bg-white/5 transition-colors">
                      <TableCell className="font-medium truncate max-w-[200px]">{item.text}</TableCell>
                      <TableCell className="text-muted-foreground">{item.lang}</TableCell>
                      <TableCell className="text-muted-foreground">{item.duration}</TableCell>
                      <TableCell className="text-muted-foreground">{item.date}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-primary/10 text-primary hover:bg-primary/20">
                          <Play className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
