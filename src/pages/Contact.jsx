import React from 'react';
import { Mail, Calendar, CheckCircle2 } from 'lucide-react';
import Section from '../components/ui/Section';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const Contact = () => {
    return (
        <div className="bg-slate-50 min-h-screen">
            <Section>
                <div className="max-w-3xl mx-auto text-center mb-12">
                    <h1 className="text-4xl font-bold text-slate-900 mb-6">Let's Build Something Great</h1>
                    <p className="text-xl text-slate-600">
                        Ready to get started? Book a call or send us a message.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Contact Form */}
                    <Card className="p-8">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a message</h2>
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                                <input type="text" id="name" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-shadow" placeholder="Your name" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                <input type="email" id="email" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-shadow" placeholder="you@example.com" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                                <textarea id="message" rows="4" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-shadow" placeholder="Tell us about your project..."></textarea>
                            </div>
                            <Button type="submit" className="w-full">Send Message</Button>
                        </form>
                    </Card>

                    {/* Contact Info & Calendar */}
                    <div className="space-y-8">
                        <div className="bg-brand-900 text-white p-8 rounded-xl shadow-lg">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Calendar className="h-6 w-6" /> Book a Discovery Call
                            </h3>
                            <p className="text-brand-100 mb-6">
                                Skip the back-and-forth emails. Schedule a free 15-minute consultation to discuss your needs.
                            </p>
                            <Button variant="secondary" className="w-full justify-center">Schedule Now</Button>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                            <h3 className="text-xl font-bold text-slate-900 mb-4">Contact Information</h3>
                            <div className="flex items-center gap-3 text-slate-600 mb-4">
                                <Mail className="h-5 w-5 text-brand-600" />
                                <a href="mailto:pixelweldstudios@gmail.com" className="hover:text-brand-600 font-medium">pixelweldstudios@gmail.com</a>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
                            <h3 className="text-xl font-bold text-slate-900 mb-4">What happens next?</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <div className="bg-green-100 p-1 rounded-full mt-0.5">
                                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                                    </div>
                                    <p className="text-sm text-slate-600">We'll review your inquiry within 24 hours.</p>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="bg-green-100 p-1 rounded-full mt-0.5">
                                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                                    </div>
                                    <p className="text-sm text-slate-600">We'll schedule a quick call to understand your goals.</p>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="bg-green-100 p-1 rounded-full mt-0.5">
                                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                                    </div>
                                    <p className="text-sm text-slate-600">You'll get a clear proposal and timeline.</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default Contact;
