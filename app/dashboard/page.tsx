"use client";
import { useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Zap, Copy, Check, LogOut } from "lucide-react";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Professional");
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState("");

  // Protected Route Check
  if (loading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin" /></div>;
  if (!user) { router.push("/login"); return null; }

  const handleLogout = () => {
    signOut(auth);
    router.push("/");
  };

  const generatePost = async () => {
    setIsLoading(true);
    setError("");
    setResults(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, tone, userId: user.uid })
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error || "Failed to generate");
      
      setResults(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied!");
  };

  return (
    <div className="min-h-screen bg-brand-light">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="font-bold text-xl text-brand-deep flex items-center gap-2">
            <Zap className="text-brand-cyan" /> Dashboard
          </h1>
          <div className="flex items-center gap-4">
             <span className="text-xs text-gray-500 hidden sm:block">{user.email}</span>
             <Button variant="ghost" size="sm" onClick={handleLogout}>
               <LogOut className="h-4 w-4 mr-2" /> Logout
             </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 sm:p-6 space-y-8">
        
        {/* Input Section */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Generate New Post</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea 
              placeholder="What's on your mind? (e.g., 'How I learned to code in 30 days')"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="min-h-25"
            />
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Select value={tone} onValueChange={setTone}>
                <SelectTrigger className="w-full sm:w-50">
                  <SelectValue placeholder="Select Tone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Professional">Professional</SelectItem>
                  <SelectItem value="Storytelling">Storytelling</SelectItem>
                  <SelectItem value="Viral">Viral / Bold</SelectItem>
                  <SelectItem value="Humanizer">Humanizer (Authentic)</SelectItem>
                </SelectContent>
              </Select>

              <Button 
                className="bg-brand-cyan hover:bg-brand-cyan/90 flex-1 sm:flex-none" 
                onClick={generatePost}
                disabled={isLoading || !topic}
              >
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Zap className="h-4 w-4 mr-2" />}
                Generate
              </Button>
            </div>
            
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          </CardContent>
        </Card>

        {/* Results Section */}
        {results && (
          <Tabs defaultValue="var1" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-4">
              <TabsTrigger value="var1">Variation 1</TabsTrigger>
              <TabsTrigger value="var2">Variation 2</TabsTrigger>
              <TabsTrigger value="var3">Variation 3</TabsTrigger>
            </TabsList>

            {["variation1", "variation2", "variation3"].map((key, idx) => (
              <TabsContent key={key} value={`var${idx+1}`}>
                <Card className="relative">
                  <div className="absolute top-2 right-2">
                     <Button variant="outline" size="sm" onClick={() => copyText(`${results[key].hook}\n\n${results[key].body}`)}>
                       <Copy className="h-3 w-3 mr-1" /> Copy
                     </Button>
                  </div>
                  <CardContent className="pt-6 pb-8 px-6">
                     <h3 className="text-lg font-bold text-brand-deep mb-3 border-l-4 border-brand-cyan pl-3">
                       {results[key].hook}
                     </h3>
                     <div className="text-brand-slate whitespace-pre-wrap leading-relaxed">
                       {results[key].body}
                     </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        )}
      </main>
    </div>
  );
}