import { motion, AnimatePresence } from 'framer-motion';
import { usePollCreator } from './hooks/usePollCreator';
import { QuestionBlock } from './components/QuestionBlock';
import { SettingsPanel } from './components/SettingsPanel';

export const PollCreator = () => {
  const { questions, addQuestion, removeQuestion, submitPoll, isSubmitting } = usePollCreator();

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        <div className="lg:col-span-2 space-y-8">
          <header className="mb-12">
            <input 
              type="text" 
              placeholder="Poll Title" 
              className="bg-transparent text-5xl font-bold tracking-tighter w-full border-none focus:ring-0 placeholder:text-white/10"
            />
          </header>

          <AnimatePresence mode="popLayout">
            {questions.map((q, index) => (
              <motion.div
                key={q.id} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <QuestionBlock 
                  index={index} 
                  onRemove={() => removeQuestion(q.id)} 
                />
              </motion.div>
            ))}
          </AnimatePresence>

          <button 
            onClick={addQuestion}
            className="w-full py-4 border border-dashed border-white/10 text-white/40 hover:border-white/40 hover:text-white transition-all rounded-lg"
          >
            + Add Question
          </button>
        </div>

        
        <aside className="space-y-6">
          <div className="sticky top-8 p-6 bg-[#121212] border border-white/10 rounded-xl">
            <h2 className="text-xs uppercase tracking-widest text-white/40 mb-6">Poll Configuration</h2>
            <SettingsPanel />
            
            <button 
              onClick={submitPoll}
              disabled={isSubmitting}
              className="w-full mt-8 py-4 bg-white text-black font-bold uppercase tracking-tighter hover:invert transition-all"
            >
              {isSubmitting ? 'Creating...' : 'Launch Poll'}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};