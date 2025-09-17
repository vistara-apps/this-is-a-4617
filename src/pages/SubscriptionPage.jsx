import React, { useState } from 'react'
import { Check, Crown, Heart, Star, Zap } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'

export default function SubscriptionPage() {
  const [billingPeriod, setBillingPeriod] = useState('monthly') // monthly, yearly
  const { user, subscription, upgradeToPremium, loading, isAuthenticated } = useApp()

  const freeFeatures = [
    'Daily curated cat digest via email',
    'Access to community showcase',
    'Vote on community posts',
    'Basic photo uploads'
  ]

  const premiumFeatures = [
    'Everything in Free',
    'Ad-free browsing experience',
    'Exclusive daily bonus cute cat',
    'Early access to themed digests',
    'Priority customer support',
    'High-resolution downloads',
    'Advanced submission analytics'
  ]

  const pricing = {
    monthly: { price: 3, period: 'month', savings: null },
    yearly: { price: 30, period: 'year', savings: '17%' }
  }

  const handleUpgrade = async () => {
    const result = await upgradeToPremium()
    if (result.success) {
      // Success handled by context
    }
  }

  if (isAuthenticated && subscription === 'premium') {
    return (
      <div className="py-16">
        <div className="app-container max-w-2xl">
          <Card className="text-center p-12">
            <div className="w-20 h-20 bg-app-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Crown className="h-10 w-10 text-app-accent fill-current" />
            </div>
            <h1 className="text-2xl font-semibold text-app-text-primary mb-4">
              You're Already Premium! 🎉
            </h1>
            <p className="text-app-text-secondary mb-8">
              Thanks for supporting Purrfect Moments. You have access to all premium features 
              and are helping us create the best cat community on the internet.
            </p>
            <div className="grid grid-cols-2 gap-4 text-center mb-8">
              <div>
                <div className="text-2xl font-bold text-app-primary">∞</div>
                <div className="text-sm text-app-text-secondary">Bonus Cats</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-app-accent">0</div>
                <div className="text-sm text-app-text-secondary">Ads Shown</div>
              </div>
            </div>
            <Button variant="outline">
              Manage Subscription
            </Button>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="py-8">
      <div className="app-container">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="app-text-display text-app-text-primary mb-6">
            Choose Your
            <span className="text-app-accent"> Purrfect Plan</span>
          </h1>
          <p className="app-text-body text-app-text-secondary max-w-2xl mx-auto">
            Start with our free plan and upgrade anytime for exclusive features and an ad-free experience
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-app-surface rounded-app-lg p-1 shadow-app-card">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2 rounded-app-md text-sm font-medium transition-all ${
                billingPeriod === 'monthly'
                  ? 'bg-app-primary text-white'
                  : 'text-app-text-secondary hover:text-app-text-primary'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-2 rounded-app-md text-sm font-medium transition-all relative ${
                billingPeriod === 'yearly'
                  ? 'bg-app-accent text-white'
                  : 'text-app-text-secondary hover:text-app-text-primary'
              }`}
            >
              Yearly
              <span className="absolute -top-2 -right-2 bg-app-accent text-white text-xs px-2 py-0.5 rounded-full">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Plans */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <Card className="p-8 relative">
            <div className="text-center mb-8">
              <Heart className="h-12 w-12 text-app-primary mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-app-text-primary mb-2">
                Free Plan
              </h3>
              <div className="text-4xl font-bold text-app-text-primary mb-2">
                $0
                <span className="text-lg font-normal text-app-text-secondary">/forever</span>
              </div>
              <p className="text-app-text-secondary">
                Perfect for casual cat lovers
              </p>
            </div>

            <ul className="space-y-3 mb-8">
              {freeFeatures.map((feature, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <Check className="h-5 w-5 text-app-primary mt-0.5 flex-shrink-0" />
                  <span className="text-app-text-secondary">{feature}</span>
                </li>
              ))}
            </ul>

            <Button 
              variant="outline" 
              className="w-full"
              disabled={isAuthenticated}
            >
              {isAuthenticated ? 'Current Plan' : 'Get Started Free'}
            </Button>
          </Card>

          {/* Premium Plan */}
          <Card className="p-8 relative ring-2 ring-app-accent">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className="bg-app-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
              </div>
            </div>

            <div className="text-center mb-8">
              <Crown className="h-12 w-12 text-app-accent mx-auto mb-4 fill-current" />
              <h3 className="text-2xl font-semibold text-app-text-primary mb-2">
                Premium Plan
              </h3>
              <div className="text-4xl font-bold text-app-text-primary mb-2">
                ${pricing[billingPeriod].price}
                <span className="text-lg font-normal text-app-text-secondary">
                  /{pricing[billingPeriod].period}
                </span>
              </div>
              {pricing[billingPeriod].savings && (
                <div className="text-app-accent font-medium">
                  Save {pricing[billingPeriod].savings}
                </div>
              )}
              <p className="text-app-text-secondary">
                For the ultimate cat experience
              </p>
            </div>

            <ul className="space-y-3 mb-8">
              {premiumFeatures.map((feature, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <Check className="h-5 w-5 text-app-accent mt-0.5 flex-shrink-0" />
                  <span className={`${index === 0 ? 'font-medium text-app-text-primary' : 'text-app-text-secondary'}`}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <Button 
              variant="primary" 
              className="w-full bg-app-accent hover:bg-app-accent/90"
              onClick={handleUpgrade}
              loading={loading}
            >
              <Crown className="h-4 w-4 mr-2" />
              Upgrade to Premium
            </Button>
          </Card>
        </div>

        {/* Feature Comparison */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-app-text-primary text-center mb-8">
            Feature Comparison
          </h2>
          
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-app-bg">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-app-text-primary">
                      Features
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-app-text-primary">
                      Free
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-app-text-primary">
                      Premium
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-app-bg">
                  {[
                    { name: 'Daily Cat Digest', free: true, premium: true },
                    { name: 'Community Access', free: true, premium: true },
                    { name: 'Photo Uploads', free: true, premium: true },
                    { name: 'Ad-Free Experience', free: false, premium: true },
                    { name: 'Bonus Daily Cat', free: false, premium: true },
                    { name: 'Early Access Features', free: false, premium: true },
                    { name: 'Priority Support', free: false, premium: true },
                    { name: 'HD Downloads', free: false, premium: true }
                  ].map((feature, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 text-sm text-app-text-primary">
                        {feature.name}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {feature.free ? (
                          <Check className="h-5 w-5 text-app-primary mx-auto" />
                        ) : (
                          <span className="text-app-text-secondary">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Check className="h-5 w-5 text-app-accent mx-auto" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-2xl mx-auto">
          <h2 className="text-2xl font-semibold text-app-text-primary text-center mb-8">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            {[
              {
                question: "Can I cancel my subscription anytime?",
                answer: "Yes! You can cancel your premium subscription at any time. You'll continue to have access to premium features until the end of your billing period."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept all major credit cards, PayPal, and other secure payment methods through our payment processor."
              },
              {
                question: "Do you offer refunds?",
                answer: "We offer a 7-day money-back guarantee for premium subscriptions. If you're not satisfied, contact us for a full refund."
              },
              {
                question: "How often do you add new features?",
                answer: "We're constantly improving Purrfect Moments! Premium users get early access to new features, which are typically released monthly."
              }
            ].map((faq, index) => (
              <Card key={index} className="p-6">
                <h3 className="font-semibold text-app-text-primary mb-2">
                  {faq.question}
                </h3>
                <p className="text-app-text-secondary">
                  {faq.answer}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}