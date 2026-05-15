import { motion } from 'framer-motion';
import { Trash2, Plus, GripVertical } from 'lucide-react';

export const QuestionBlock = ({ question, index, onUpdate, onRemove, onAddOption }) => {
  return (
    <motion.div
      layout
      className="group relative p-6 bg-[#121212] border border-white/10 rounded-xl hover:border-white/20 transition-colors shadow-xl"
    >
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-white/20">
          <GripVertical size={16} />
          <span className="text-[10px] uppercase tracking-widest font-bold">
            Question {index + 1}
          </span>
        </div>
        <button 
          onClick={onRemove}
          className="opacity-0 group-hover:opacity-100 p-2 text-white/20 hover:text-white transition-all"
        >
          <Trash2 size={16} />
        </button>
      </div>

      
      <input
        type="text"
        value={question.text}
        onChange={(e) => onUpdate(question.id, 'text', e.target.value)}
        placeholder="Enter your question..."
        className="w-full bg-transparent text-2xl font-semibold tracking-tight text-white border-none focus:ring-0 placeholder:text-white/5"
      />

      
      <div className="mt-6 space-y-3">
        {question.options.map((option, optIndex) => (
          <div key={option.id} className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <input
              type="text"
              value={option.text}
              onChange={(e) => onUpdate(question.id, 'option', e.target.value, option.id)}
              placeholder={`Option ${optIndex + 1}`}
              className="flex-1 bg-black/50 border border-white/5 p-2 text-sm text-white/80 focus:border-white/20 focus:outline-none rounded transition-all"
            />
          </div>
        ))}
        
        <button
          onClick={() => onAddOption(question.id)}
          className="flex items-center gap-2 text-[10px] uppercase tracking-tighter text-white/40 hover:text-white transition-colors mt-4"
        >
          <Plus size={12} /> Add Option
        </button>
      </div>

      
      <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-6">
        <label className="flex items-center gap-3 cursor-pointer group/toggle">
          <div className="relative">
            <input
              type="checkbox"
              checked={question.isMandatory}
              onChange={(e) => onUpdate(question.id, 'isMandatory', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-8 h-4 bg-white/5 border border-white/10 rounded-full peer-checked:bg-white transition-all" />
            <div className="absolute top-1 left-1 w-2 h-2 bg-white/20 rounded-full peer-checked:bg-black transition-all peer-checked:translate-x-4" />
          </div>
          <span className="text-[10px] uppercase tracking-widest text-white/40 group-hover/toggle:text-white/60 transition-colors">
            Mandatory
          </span>
        </label>
      </div>
    </motion.div>
  );
};