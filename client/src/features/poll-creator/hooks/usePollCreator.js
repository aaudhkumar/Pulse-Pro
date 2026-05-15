import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { nanoid } from 'nanoid';
import { pollSchema } from '../../../shared/schemas'; 
import * as pollApi from '../services/poll.api';

export const usePollCreator = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  
  const [pollDraft, setPollDraft] = useState({
    title: '',
    questions: [
      { id: nanoid(), text: '', isMandatory: true, options: [{ id: nanoid(), text: '' }] }
    ],
    settings: {
      isAnonymous: false, 
      expiresAt: '',
      isPublished: true
    }
  });

  
  const addQuestion = useCallback(() => {
    setPollDraft(prev => ({
      ...prev,
      questions: [...prev.questions, { 
        id: nanoid(), 
        text: '', 
        isMandatory: true, 
        options: [{ id: nanoid(), text: '' }] 
      }]
    }));
  }, []);

  const removeQuestion = useCallback((qId) => {
    setPollDraft(prev => ({
      ...prev,
      questions: prev.questions.filter(q => q.id !== qId)
    }));
  }, []);

  
  const addOption = useCallback((qId) => {
    setPollDraft(prev => ({
      ...prev,
      questions: prev.questions.map(q => 
        q.id === qId ? { ...q, options: [...q.options, { id: nanoid(), text: '' }] } : q
      )
    }));
  }, []);

  
  const updateSettings = useCallback((key, value) => {
    setPollDraft(prev => ({
      ...prev,
      settings: { ...prev.settings, [key]: value }
    }));
  }, []);

  
  const submitPoll = async () => {
    setIsSubmitting(true);
    setErrors({});

    try {
      
      
      const sanitizedData = {
        ...pollDraft,
        questions: pollDraft.questions.map((q) => ({
          text: q.text,
          isMandatory: q.isMandatory,
          options: q.options.map((opt) => ({ text: opt.text })),
        })),
      };

      pollSchema.parse(sanitizedData); 

      
      const response = await pollApi.createPoll(sanitizedData);
      
      
      navigate(`/polls/${response.slug}/analytics`);
    } catch (err) {
      
      setErrors(err.flatten?.().fieldErrors || { global: err.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    pollDraft,
    setPollDraft,
    addQuestion,
    removeQuestion,
    addOption,
    updateSettings,
    submitPoll,
    isSubmitting,
    errors
  };
};