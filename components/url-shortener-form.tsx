"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link2, Copy, Check, X, ArrowRight, Sparkles } from "lucide-react";
import { createShortUrl, checkAvailability } from "@/app/actions";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

// Simple debounce hook
function useDebounceValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  return debouncedValue;
}

export default function UrlShortenerForm() {
  const [url, setUrl] = useState("");
  const [customAlias, setCustomAlias] = useState("");
  const [isCustom, setIsCustom] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    shortCode?: string;
    error?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const debouncedAlias = useDebounceValue(customAlias, 500);
  const [availability, setAvailability] = useState<
    "available" | "taken" | "loading" | null
  >(null);

  useEffect(() => {
    if (!isCustom || !debouncedAlias || debouncedAlias.length < 3) {
      setAvailability(null);
      return;
    }

    const check = async () => {
      setAvailability("loading");
      const isAvailable = await checkAvailability(debouncedAlias);
      setAvailability(isAvailable ? "available" : "taken");
    };

    check();
  }, [debouncedAlias, isCustom]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    if (!url) return;

    const res = await createShortUrl(url, isCustom ? customAlias : undefined);
    setResult(res);
    setLoading(false);
  };

  const fullShortUrl = result?.shortCode
    ? `${window.location.protocol}//${window.location.host}/${result.shortCode}`
    : "";

  const copyToClipboard = () => {
    if (!fullShortUrl) return;
    navigator.clipboard.writeText(fullShortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-md px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="border-white/20 bg-white/10 backdrop-blur-md shadow-2xl">
          <CardHeader className="text-center pb-8 pt-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg"
            >
              <Link2 className="h-8 w-8 text-white" />
            </motion.div>
            <CardTitle className="text-3xl font-bold text-white tracking-tight">
              Shorten Your Link
            </CardTitle>
            <CardDescription className="text-indigo-200">
              Paste your long URL below to get started
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="url" className="text-indigo-100">
                  Destination URL
                </Label>
                <Input
                  id="url"
                  type="url"
                  placeholder="https://example.com/very-long-url"
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-indigo-500 h-12"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </div>

              <div className="space-y-4">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setIsCustom(!isCustom)}
                  className="text-indigo-300 hover:text-indigo-200 hover:bg-white/5 w-full justify-start p-0 h-auto font-medium"
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  {isCustom ? "Use random alias" : "Customize your link"}
                </Button>

                <AnimatePresence>
                  {isCustom && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="relative">
                        <Input
                          placeholder="custom-alias"
                          className={cn(
                            "bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-indigo-500 pr-12 h-12",
                            availability === "available" &&
                              "border-green-500/50 focus-visible:ring-green-500",
                            availability === "taken" &&
                              "border-red-500/50 focus-visible:ring-red-500"
                          )}
                          value={customAlias}
                          onChange={(e) =>
                            setCustomAlias(
                              e.target.value.replace(/[^a-zA-Z0-9-_]/g, "")
                            )
                          }
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                          {availability === "loading" && (
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-indigo-400 border-t-transparent" />
                          )}
                          {availability === "available" && (
                            <Check className="h-5 w-5 text-green-400" />
                          )}
                          {availability === "taken" && (
                            <X className="h-5 w-5 text-red-400" />
                          )}
                        </div>
                      </div>
                      {availability === "taken" && (
                        <p className="mt-2 text-xs text-red-300 ml-1">
                          This alias is already taken
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Button
                type="submit"
                disabled={loading || (isCustom && availability === "taken")}
                className="w-full h-12 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg transition-all text-lg font-semibold"
              >
                {loading ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <>
                    Shorten URL
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
            </form>

            <AnimatePresence>
              {result && !result.error && (
                <motion.div
                  initial={{ opacity: 0, marginTop: 0 }}
                  animate={{ opacity: 1, marginTop: 24 }}
                  exit={{ opacity: 0, marginTop: 0 }}
                >
                  <Alert className="bg-green-500/10 border-green-500/20 text-green-100">
                    <Check className="h-4 w-4 text-green-400" />
                    <AlertTitle className="text-green-300 mb-2">
                      Success! Your link is ready
                    </AlertTitle>
                    <AlertDescription className="flex items-center justify-between gap-2 p-2 bg-black/20 rounded-lg mt-2">
                      <span className="truncate text-sm font-mono flex-1">
                        {fullShortUrl}
                      </span>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={copyToClipboard}
                        className="h-8 w-8 hover:bg-green-500/20 hover:text-green-200"
                      >
                        {copied ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    </AlertDescription>
                  </Alert>
                </motion.div>
              )}

              {result?.error && (
                <motion.div
                  initial={{ opacity: 0, marginTop: 0 }}
                  animate={{ opacity: 1, marginTop: 24 }}
                  exit={{ opacity: 0, marginTop: 0 }}
                >
                  <Alert
                    variant="destructive"
                    className="bg-red-950/50 border-red-900 text-red-200"
                  >
                    <X className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{result.error}</AlertDescription>
                  </Alert>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
