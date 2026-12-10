'use client';

import React, { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  const supabase = createClient();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Suggestion');
  const [message, setMessage] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmitSuggestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const { error: dbError } = await supabase
        .from('suggestions')
        .insert({
          name,
          email,
          category,
          message
        });

      if (dbError) throw dbError;

      setSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err: unknown) {
      console.error('Error submitting suggestion:', err);
      // Fallback for mock environment
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const isMock = !url || url.includes('placeholder');
      if (isMock) {
        // Save to localStorage mock list
        const mockList = JSON.parse(localStorage.getItem('mock_suggestions') || '[]');
        mockList.push({
          id: `sugg-${Date.now()}`,
          name,
          email,
          category,
          message,
          created_at: new Date().toISOString()
        });
        localStorage.setItem('mock_suggestions', JSON.stringify(mockList));
        
        setSuccess(true);
        setName('');
        setEmail('');
        setMessage('');
      } else {
        const msg = err instanceof Error ? err.message : 'Failed to submit suggestion. Please try again.';
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 bg-background text-text min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-text">Get in Touch</h1>
          <p className="text-sm text-muted">
            Have suggestions for course chapters or new modules? Fill out the Suggestion Box below.
          </p>
        </div>

        {/* Contact Info & Suggestion Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          
          {/* Info Details (2 cols) */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-card border border-border p-6 rounded-2xl shadow-sm space-y-6">
              <h2 className="font-heading text-lg font-bold text-text">Contact Information</h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-primary/10 rounded-xl text-primary flex items-center justify-center">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-semibold">Phone Support</p>
                    <a href="tel:7301939227" className="text-sm font-bold text-text hover:text-primary transition-colors">
                      +91 7301939227
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-primary/10 rounded-xl text-primary flex items-center justify-center">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-semibold">Email Support</p>
                    <a href="mailto:nihaljaiswal397@gmail.com" className="text-sm font-bold text-text hover:text-primary transition-colors">
                      nihaljaiswal397@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-primary/10 rounded-xl text-primary flex items-center justify-center">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-semibold">HQ Location</p>
                    <p className="text-sm font-bold text-text">
                      India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-tr from-primary/10 to-blue-500/10 border border-primary/20 p-6 rounded-2xl">
              <h3 className="font-heading text-sm font-bold text-text mb-2 flex items-center gap-1.5">
                <MessageSquare className="h-4 w-4 text-primary" /> Suggestions Policy
              </h3>
              <p className="text-xs text-muted leading-relaxed">
                We review submitted feedback weekly. If you suggest detailed curriculum outlines for specific chapters, they may be added in upcoming seeding iterations!
              </p>
            </div>
          </div>

          {/* Suggestion Box Form (3 cols) */}
          <div className="md:col-span-3">
            <div className="bg-card border border-border p-8 rounded-2xl shadow-sm space-y-6">
              <h2 className="font-heading text-lg font-bold text-text">Suggestion Box</h2>
              
              {success && (
                <div className="p-4 bg-success/10 border border-success/20 rounded-xl flex items-center gap-3 text-sm text-success">
                  <CheckCircle className="h-5 w-5 flex-shrink-0" />
                  <span>Your suggestion was submitted successfully! Thank you for helping build Virelith.</span>
                </div>
              )}

              {error && (
                <div className="p-4 bg-danger/10 border border-danger/20 rounded-xl flex items-center gap-3 text-sm text-danger">
                  <AlertCircle className="h-5 w-5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmitSuggestion} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-text" htmlFor="name">Your Name</label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full px-4 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-text" htmlFor="email">Your Email</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@example.com"
                      className="w-full px-4 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-text" htmlFor="category">Feedback Category</label>
                  <select
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="Suggestion">Suggestion / Request Feature</option>
                    <option value="Feedback">General Feedback</option>
                    <option value="Bug">Bug Report</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-text" htmlFor="message">Message / Detail</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Provide a detailed suggestion or explain the topic request..."
                    className="w-full px-4 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-6 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-bold rounded-xl shadow transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>{loading ? 'Submitting...' : 'Submit Suggestion'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
