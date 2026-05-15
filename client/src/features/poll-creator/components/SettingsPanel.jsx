import { Shield, Clock, Globe } from 'lucide-react';
import { usePollCreator } from '../hooks/usePollCreator';

export const SettingsPanel = () => {
  const { pollDraft, updateSettings, errors } = usePollCreator();

  return (
    <div className="space-y-8">
      
      <section className="space-y-4">
        <div className="flex items-center gap-3 text-white/40">
          <Shield size={16} />
          <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold">Privacy</h3>
        </div>
        
        <label className="flex items-center justify-between p-4 bg-black/40 border border-white/5 rounded-lg cursor-pointer hover:border-white/10 transition-all group">
          <div className="space-y-1">
            <span className="text-sm font-medium text-white/80 group-hover:text-white">Anonymous Mode</span>
            <p className="text-[10px] text-white/20">Do not link voter identities to responses.</p>
          </div>
          <div className="relative">
            <input
              type="checkbox"
              checked={pollDraft.settings.isAnonymous}
              onChange={(e) => updateSettings('isAnonymous', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-10 h-5 bg-white/5 border border-white/10 rounded-full peer-checked:bg-white transition-all" />
            <div className="absolute top-1 left-1 w-3 h-3 bg-white/20 rounded-full peer-checked:bg-black transition-all peer-checked:translate-x-5" />
          </div>
        </label>
      </section>

      
      <section className="space-y-4">
        <div className="flex items-center gap-3 text-white/40">
          <Clock size={16} />
          <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold">Temporal Control</h3>
        </div>
        
        <div className="space-y-2">
          <input
            type="datetime-local"
            value={pollDraft.settings.expiresAt}
            onChange={(e) => updateSettings('expiresAt', e.target.value)}
            className="w-full bg-black/40 border border-white/5 p-4 text-sm text-white/80 focus:border-white/20 focus:outline-none rounded-lg transition-all [color-scheme:dark]"
          />
          <p className="text-[10px] text-white/20">Responses will be automatically rejected after this time.</p>
          {errors['settings.expiresAt'] && (
            <p className="text-[10px] text-white/40 italic">{errors['settings.expiresAt']}</p>
          )}
        </div>
      </section>

      
      <section className="space-y-4">
        <div className="flex items-center gap-3 text-white/40">
          <Globe size={16} />
          <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold">Visibility</h3>
        </div>
        
        <label className="flex items-center justify-between p-4 bg-black/40 border border-white/5 rounded-lg cursor-pointer hover:border-white/10 transition-all group">
          <div className="space-y-1">
            <span className="text-sm font-medium text-white/80 group-hover:text-white">Publish Results</span>
            <p className="text-[10px] text-white/20">Allow respondents to view the outcome summary.</p>
          </div>
          <div className="relative">
            <input
              type="checkbox"
              checked={pollDraft.settings.isPublished}
              onChange={(e) => updateSettings('isPublished', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-10 h-5 bg-white/5 border border-white/10 rounded-full peer-checked:bg-white transition-all" />
            <div className="absolute top-1 left-1 w-3 h-3 bg-white/20 rounded-full peer-checked:bg-black transition-all peer-checked:translate-x-5" />
          </div>
        </label>
      </section>
    </div>
  );
};