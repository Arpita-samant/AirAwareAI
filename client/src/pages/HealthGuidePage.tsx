import React from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Home,
  Car,
  Users,
  Activity,
  CheckCircle,
} from 'lucide-react';

export const HealthGuidePage: React.FC = () => {
  return (
    <div className="space-y-12 pb-16">
      {/* Header Banner */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E5E9] shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200 text-xs font-medium mb-2">
          <img src="/logo.png" alt="AirAware Flower" className="w-3.5 h-3.5 object-contain" />
          <span>Health Guidance & Protection Standards</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-light text-[#17191C] tracking-tight">
          Practical Health & Protection Guide
        </h1>
        <p className="text-xs sm:text-sm text-[#6F7782] mt-1 max-w-2xl font-normal">
          Evidence-based strategies to minimize toxic particulate inhalation, safeguard vulnerable family members, and maintain healthy indoor living environments.
        </p>
      </section>

      {/* 4 Core Protection Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pillar 1: Outdoor Protection */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E4E5E9] shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 text-[#17191C] font-medium text-base">
            <div className="w-9 h-9 rounded-xl bg-[#536C8A]/10 text-[#536C8A] flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
            <span>Outdoor Air Protection</span>
          </div>

          <p className="text-xs text-[#6F7782] leading-relaxed font-normal">
            During moderate to severe AQI days, physical exercise drastically escalates lung ventilation volumes from 6 liters/min at rest to 60–100 liters/min.
          </p>

          <ul className="space-y-2.5 text-xs text-[#17191C]">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#65BFA7] shrink-0 mt-0.5" />
              <span><strong>Shift Cardio Indoors:</strong> When AQI exceeds 150, replace outdoor runs or cycling with indoor bodyweight or gym workouts.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#65BFA7] shrink-0 mt-0.5" />
              <span><strong>Avoid Early Morning Inversions:</strong> Pollution is usually highest between 5:30 AM and 8:30 AM in winter due to cold air trapping surface exhaust.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#65BFA7] shrink-0 mt-0.5" />
              <span><strong>Choose Green Buffers:</strong> If walking outdoors, use neighborhood parks or pedestrian streets rather than busy multi-lane highway corridors.</span>
            </li>
          </ul>
        </div>

        {/* Pillar 2: Indoor Air Protection */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E4E5E9] shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 text-[#17191C] font-medium text-base">
            <div className="w-9 h-9 rounded-xl bg-[#A8B9D0]/20 text-[#536C8A] flex items-center justify-center">
              <Home className="w-5 h-5" />
            </div>
            <span>Indoor Air Quality Sanctuary</span>
          </div>

          <p className="text-xs text-[#6F7782] leading-relaxed font-normal">
            Indoor spaces can trap airborne particulates if not filtered and maintained intentionally.
          </p>

          <ul className="space-y-2.5 text-xs text-[#17191C]">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#536C8A] shrink-0 mt-0.5" />
              <span><strong>Zero Open Combustion:</strong> Stop burning incense (agarbatti), mosquito coils, or scented candles indoors.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#536C8A] shrink-0 mt-0.5" />
              <span><strong>Selective Midday Ventilation:</strong> Open windows for 30 minutes between 1:00 PM and 3:30 PM when solar thermal mixing lowers ground AQI.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#536C8A] shrink-0 mt-0.5" />
              <span><strong>Wet Mopping:</strong> Replace dry broom sweeping with wet microfiber mopping to avoid re-suspending settled dust.</span>
            </li>
          </ul>
        </div>

        {/* Pillar 3: Commute & Transit */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E4E5E9] shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 text-[#17191C] font-medium text-base">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Car className="w-5 h-5" />
            </div>
            <span>Commuting & Road Exposure</span>
          </div>

          <p className="text-xs text-[#6F7782] leading-relaxed font-normal">
            Roadside corridors contain the highest concentrations of freshly combusted black carbon and toxic nitrogen dioxide.
          </p>

          <ul className="space-y-2.5 text-xs text-[#17191C]">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span><strong>Recirculation AC Mode:</strong> Set your car air conditioner to internal recirculation mode when in congested traffic.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span><strong>Two-Wheeler Protection:</strong> Wear an N95 mask while riding scooters or motorcycles during rush hour.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span><strong>Avoid Idling Near Traffic Hubs:</strong> Stand back from bus terminal curbs where diesel exhaust plumes concentrate.</span>
            </li>
          </ul>
        </div>

        {/* Pillar 4: Vulnerable & Sensitive Groups */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E4E5E9] shadow-2xs space-y-4">
          <div className="flex items-center gap-2.5 text-[#17191C] font-medium text-base">
            <div className="w-9 h-9 rounded-xl bg-[#C7B5D9]/25 text-[#536C8A] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <span>Guidance for Sensitive Groups</span>
          </div>

          <p className="text-xs text-[#6F7782] leading-relaxed font-normal">
            Children, older adults, pregnant individuals, and people with existing respiratory or cardiac conditions experience elevated risk.
          </p>

          <ul className="space-y-2.5 text-xs text-[#17191C]">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#536C8A] shrink-0 mt-0.5" />
              <span><strong>Children:</strong> Children breathe 50% more air per pound of body weight than adults; avoid outdoor sports when AQI is Poor.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#536C8A] shrink-0 mt-0.5" />
              <span><strong>Asthma / COPD:</strong> Always keep prescribed rescue inhalers accessible; monitor peak flow during seasonal spikes.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-[#536C8A] shrink-0 mt-0.5" />
              <span><strong>Heart Conditions:</strong> Elevated PM2.5 triggers systemic vasoconstriction; avoid strenuous cold-morning exertion.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Mask Comparison Table */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E4E5E9] shadow-xs space-y-6">
        <div>
          <h2 className="text-xl font-medium text-[#17191C] tracking-tight">
            Mask Comparison: What Actually Filters PM2.5?
          </h2>
          <p className="text-xs text-[#6F7782] mt-1 font-normal">
            Understanding filter media, seal efficiency, and realistic particulate capture rates.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[560px]">
            <thead>
              <tr className="border-b border-[#E4E5E9] text-[#6F7782] font-medium uppercase tracking-wider">
                <th className="py-3 px-3">Mask Standard</th>
                <th className="py-3 px-3">PM2.5 Filtration</th>
                <th className="py-3 px-3">Facial Seal Fit</th>
                <th className="py-3 px-3">Verdict</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E5E9]">
              <tr className="hover:bg-[#F9F9FB]">
                <td className="py-3.5 px-3 font-medium text-[#17191C]">Cloth Mask / Bandana</td>
                <td className="py-3.5 px-3 text-rose-600 font-medium">10% – 25%</td>
                <td className="py-3.5 px-3 text-[#6F7782]">Very Poor (Air leaks around edges)</td>
                <td className="py-3.5 px-3 text-rose-700">❌ Ineffective against fine particulate matter</td>
              </tr>
              <tr className="hover:bg-[#F9F9FB]">
                <td className="py-3.5 px-3 font-medium text-[#17191C]">Standard 3-Ply Surgical Mask</td>
                <td className="py-3.5 px-3 text-amber-600 font-medium">30% – 50%</td>
                <td className="py-3.5 px-3 text-[#6F7782]">Loose (Gaps at cheeks and nose)</td>
                <td className="py-3.5 px-3 text-amber-700">⚠️ Stops large droplets; leaks fine PM2.5</td>
              </tr>
              <tr className="hover:bg-[#65BFA7]/10 bg-[#65BFA7]/5">
                <td className="py-3.5 px-3 font-medium text-[#17191C]">Certified N95 / KN95 / FFP2</td>
                <td className="py-3.5 px-3 text-[#2C6E5C] font-semibold">95%+ (Certified)</td>
                <td className="py-3.5 px-3 text-[#17191C]">Tight perimeter seal with nose clip</td>
                <td className="py-3.5 px-3 text-[#2C6E5C] font-medium">✅ Gold standard for urban smog protection</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Medical Disclaimer Banner */}
      <section className="p-6 rounded-3xl bg-[#F9F9FB] border border-[#E4E5E9] text-[#17191C] space-y-2">
        <div className="flex items-center gap-2 font-medium text-sm text-[#17191C]">
          <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0" />
          <span>Important Medical Disclaimer</span>
        </div>
        <p className="text-xs text-[#6F7782] leading-relaxed font-normal">
          AirAware is an environmental awareness and lifestyle adaptation platform. The guidance, suggestions, and insights generated by the platform do not constitute medical diagnosis, treatment, prognosis, or clinical healthcare advice. Air pollution affects individuals differently based on personal medical history. If you or a family member experience persistent shortness of breath, chest pain, chronic coughing, or acute wheezing, seek immediate attention from a licensed medical physician or hospital emergency service.
        </p>
      </section>
    </div>
  );
};
