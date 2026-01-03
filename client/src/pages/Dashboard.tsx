import { useLatestReading, useCreateReading } from "@/hooks/use-readings";
import { GlassCard, GlassHeader } from "@/components/GlassCard";
import { StatusIndicator, CircularProgress } from "@/components/StatusIndicator";
import { Loader2, Thermometer, Droplets, Wind, Home, Leaf, CloudSun, MapPin, Plus } from "lucide-react";
import bgImage from "@assets/image_1767418025809.png";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertReadingSchema } from "@shared/schema";
import { z } from "zod";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

// Schema for form
const formSchema = insertReadingSchema;
type FormData = z.infer<typeof formSchema>;

function AddReadingDialog() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const createReading = useCreateReading();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      indoorAqi: 25,
      outdoorAqi: 45,
      indoorTemp: 21.0,
      outdoorTemp: 23.0,
      indoorHumidity: 43,
      outdoorHumidity: 65,
      pm25: 12.0,
      pm10: 20.0,
      co2: 450,
      tvoc: 150
    }
  });

  const onSubmit = (data: FormData) => {
    createReading.mutate(data, {
      onSuccess: () => {
        setOpen(false);
        reset();
        toast({ title: "Success", description: "New reading added successfully" });
      },
      onError: (err) => {
        toast({ variant: "destructive", title: "Error", description: err.message });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          size="icon"
          className="rounded-full bg-white/10 border-white/20 hover:bg-white/20 text-white backdrop-blur-md"
        >
          <Plus className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-zinc-950/90 border-zinc-800 text-white backdrop-blur-xl sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Add Manual Sensor Reading</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-2 gap-4 py-4">
          <div className="col-span-2 text-sm font-semibold text-primary mb-1">Indoor Metrics</div>
          <div className="space-y-2">
            <Label htmlFor="indoorAqi">Indoor AQI</Label>
            <Input id="indoorAqi" type="number" {...register("indoorAqi", { valueAsNumber: true })} className="bg-black/40 border-white/10" />
            {errors.indoorAqi && <p className="text-red-400 text-xs">{errors.indoorAqi.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="indoorTemp">Indoor Temp (°C)</Label>
            <Input id="indoorTemp" step="0.1" type="number" {...register("indoorTemp", { valueAsNumber: true })} className="bg-black/40 border-white/10" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="indoorHumidity">Indoor Humidity (%)</Label>
            <Input id="indoorHumidity" type="number" {...register("indoorHumidity", { valueAsNumber: true })} className="bg-black/40 border-white/10" />
          </div>

          <div className="col-span-2 text-sm font-semibold text-primary mb-1 mt-2">Outdoor Metrics</div>
          <div className="space-y-2">
            <Label htmlFor="outdoorAqi">Outdoor AQI</Label>
            <Input id="outdoorAqi" type="number" {...register("outdoorAqi", { valueAsNumber: true })} className="bg-black/40 border-white/10" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="outdoorTemp">Outdoor Temp (°C)</Label>
            <Input id="outdoorTemp" step="0.1" type="number" {...register("outdoorTemp", { valueAsNumber: true })} className="bg-black/40 border-white/10" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="outdoorHumidity">Outdoor Humidity (%)</Label>
            <Input id="outdoorHumidity" type="number" {...register("outdoorHumidity", { valueAsNumber: true })} className="bg-black/40 border-white/10" />
          </div>

          <div className="col-span-2 text-sm font-semibold text-primary mb-1 mt-2">Pollutants</div>
          <div className="grid grid-cols-2 gap-4 col-span-2">
             <div className="space-y-2">
              <Label htmlFor="pm25">PM 2.5</Label>
              <Input id="pm25" step="0.1" type="number" {...register("pm25", { valueAsNumber: true })} className="bg-black/40 border-white/10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pm10">PM 10</Label>
              <Input id="pm10" step="0.1" type="number" {...register("pm10", { valueAsNumber: true })} className="bg-black/40 border-white/10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="co2">CO2 (ppm)</Label>
              <Input id="co2" type="number" {...register("co2", { valueAsNumber: true })} className="bg-black/40 border-white/10" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tvoc">TVOC (ppb)</Label>
              <Input id="tvoc" type="number" {...register("tvoc", { valueAsNumber: true })} className="bg-black/40 border-white/10" />
            </div>
          </div>
          
          <Button 
            type="submit" 
            disabled={createReading.isPending}
            className="col-span-2 mt-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            {createReading.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Submit Reading"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function Dashboard() {
  const { data: reading, isLoading, error } = useLatestReading();

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto" />
          <p className="text-white/60 font-display animate-pulse">Connecting to sensors...</p>
        </div>
      </div>
    );
  }

  // Error State (or empty)
  if (error || !reading) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
        <div className="relative z-10 glass-panel p-8 rounded-2xl max-w-md text-center">
          <Leaf className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2 font-display">No Data Available</h2>
          <p className="text-white/60 mb-6">Initialize the dashboard by adding the first sensor reading.</p>
          <AddReadingDialog />
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat relative overflow-x-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/40 to-black/60" />

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-4 py-6 md:py-8 lg:py-12 min-h-screen flex flex-col">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white font-display tracking-tight">Air Quality Dashboard</h1>
            <div className="flex items-center gap-2 mt-2 text-white/70">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium tracking-wide">NEW DELHI, INDIA</span>
              <span className="w-1 h-1 bg-white/30 rounded-full mx-1" />
              <span className="text-sm text-white/50">{format(new Date(), "EEEE, d MMM yyyy")}</span>
            </div>
          </div>

          <div className="flex gap-4 items-center">
            {/* Quick Weather Widget */}
            <GlassCard className="!p-4 flex gap-6 rounded-2xl !bg-black/60 !border-white/10" delay={0.1}>
               <div className="flex flex-col items-center">
                 <div className="flex items-center gap-1.5 text-white/60 text-xs mb-1 uppercase tracking-wider font-semibold">
                   <Thermometer className="w-3 h-3" />
                   Out
                 </div>
                 <span className="text-lg font-bold text-white font-display">{reading.outdoorTemp}°</span>
               </div>
               <div className="w-px bg-white/10 h-8 self-center" />
               <div className="flex flex-col items-center">
                 <div className="flex items-center gap-1.5 text-white/60 text-xs mb-1 uppercase tracking-wider font-semibold">
                   <Thermometer className="w-3 h-3" />
                   In
                 </div>
                 <span className="text-lg font-bold text-white font-display">{reading.indoorTemp}°</span>
               </div>
               <div className="w-px bg-white/10 h-8 self-center" />
               <div className="flex flex-col items-center">
                 <div className="flex items-center gap-1.5 text-white/60 text-xs mb-1 uppercase tracking-wider font-semibold">
                   <Droplets className="w-3 h-3" />
                   Hum
                 </div>
                 <span className="text-lg font-bold text-white font-display">{reading.indoorHumidity}%</span>
               </div>
            </GlassCard>
            
            <AddReadingDialog />
          </div>
        </header>

        {/* Hero Message */}
        <section className="mb-12 max-w-2xl">
           <GlassCard delay={0.2} className="!bg-transparent !border-0 shadow-none !backdrop-blur-none !p-0 overflow-visible">
            <h2 className="text-5xl md:text-7xl font-bold text-white font-display leading-[0.9] tracking-tight mb-4 drop-shadow-xl">
              Clean & Safe<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-300">Air Quality</span>
            </h2>
            <p className="text-lg md:text-xl text-white/80 font-light border-l-4 border-primary pl-4 max-w-lg">
              Air quality is currently excellent. It's a great day to open windows or enjoy outdoor activities.
            </p>
           </GlassCard>
        </section>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-auto">
          
          {/* Card 1: Indoor Environment */}
          <GlassCard delay={0.3} className="flex flex-col justify-between h-full">
            <GlassHeader title="Indoor Environment" subtitle="Living Room Sensor" icon={Home} />
            
            <div className="flex flex-col items-center my-6">
              <CircularProgress 
                value={100 - (reading.indoorAqi / 500 * 100)} // Inverse visualization logic for demo
                label="Air Quality Index"
                subLabel="Good"
                color="text-green-400"
              />
            </div>

            <div className="space-y-1">
              <div className="bg-white/5 rounded-xl p-3 flex justify-between items-center border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                    <Thermometer className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-white/80">Temperature</span>
                </div>
                <span className="text-lg font-bold text-white font-display">{reading.indoorTemp}°C</span>
              </div>
              
              <div className="bg-white/5 rounded-xl p-3 flex justify-between items-center border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
                    <Droplets className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-white/80">Humidity</span>
                </div>
                <span className="text-lg font-bold text-white font-display">{reading.indoorHumidity}%</span>
              </div>
            </div>
          </GlassCard>

          {/* Card 2: Outdoor Environment */}
          <GlassCard delay={0.4} className="flex flex-col justify-between h-full">
            <GlassHeader title="Outdoor Environment" subtitle="Balcony Sensor" icon={CloudSun} />
            
            <div className="flex flex-col items-center my-6">
               <CircularProgress 
                value={100 - (reading.outdoorAqi / 500 * 100)} 
                label="Air Quality Index"
                subLabel="Moderate"
                color="text-primary"
              />
            </div>

            <div className="space-y-1">
              <div className="bg-white/5 rounded-xl p-3 flex justify-between items-center border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-orange-500/20 text-orange-400">
                    <Thermometer className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-white/80">Temperature</span>
                </div>
                <span className="text-lg font-bold text-white font-display">{reading.outdoorTemp}°C</span>
              </div>
              
              <div className="bg-white/5 rounded-xl p-3 flex justify-between items-center border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                    <Droplets className="w-4 h-4" />
                  </div>
                  <span className="text-sm text-white/80">Humidity</span>
                </div>
                <span className="text-lg font-bold text-white font-display">{reading.outdoorHumidity}%</span>
              </div>
            </div>
          </GlassCard>

          {/* Card 3: Detailed Pollutants */}
          <GlassCard delay={0.5} className="flex flex-col h-full">
            <GlassHeader title="Indoor Pollutants" subtitle="Detailed Analysis" icon={Wind} />
            
            <div className="flex-1 flex flex-col justify-center space-y-2">
              <StatusIndicator 
                label="PM 2.5" 
                value={reading.pm25} 
                unit="µg/m³" 
                status={reading.pm25 < 15 ? "good" : "moderate"} 
              />
              <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              
              <StatusIndicator 
                label="PM 10" 
                value={reading.pm10} 
                unit="µg/m³" 
                status={reading.pm10 < 45 ? "good" : "moderate"} 
              />
              <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              
              <StatusIndicator 
                label="CO2" 
                value={reading.co2} 
                unit="ppm" 
                status={reading.co2 < 1000 ? "good" : "moderate"} 
              />
              <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              
              <StatusIndicator 
                label="TVOC" 
                value={reading.tvoc} 
                unit="ppb" 
                status={reading.tvoc < 300 ? "good" : "moderate"} 
              />
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/10 text-center">
              <p className="text-xs text-white/40">Last updated: {format(new Date(), "h:mm a")}</p>
            </div>
          </GlassCard>

        </div>
      </div>
    </div>
  );
}
