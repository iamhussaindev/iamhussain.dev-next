'use client'

import Subtitle from '@components/ui/atoms/Subtitle'
import Title from '@components/ui/atoms/Title'
import { Section } from '@components/ui/molecules/Section'
import { IconSend } from '@tabler/icons-react'
import React, { useState } from 'react'
import { toast } from 'react-toastify'
import { addDoc, collection } from 'firebase/firestore'
import { db } from '@lib/config/firebase'

const isValidEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

const ContactForm = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !email || !message) {
      toast.error('Please fill all the fields')
      return
    }

    if (!isValidEmail(email)) {
      toast.error('Please enter a valid email')
      return
    }

    setIsLoading(true)

    await addDoc(collection(db, 'mail'), {
      to: ['iamhussain.dev@gmail.com'],
      message: {
        subject: 'New Contact Form Message',
        text: 'You have a new contact request',
        html: `<p>Name: ${name}</p><p>Email: ${email}</p><p>Message: ${message}</p>`,
      },
    })
      .then(() => {
        toast.success('Message sent successfully')
        setName('')
        setEmail('')
        setMessage('')
        setIsLoading(false)
      })
      .catch(err => {
        console.log(err)
        toast.error('Failed to send message')
        setIsLoading(false)
      })
  }

  return (
    <Section className="pb-0 w-full flex">
      <div className="flex flex-col w-full">
        <Subtitle>CONNECT WITH ME</Subtitle>
        <Title>Let&apos;s Connect & Build Something Great</Title>
        <div className="text-md space-y-2 leading-8 text-secondary flex flex-col md:flex-row gap-2">
          <div className="flex md:flex-row flex-col gap-2 w-full">
            <div className="flex flex-col w-full gap-y-8 mt-4">
              <div className="flex flex-col gap-2">
                <span className="text-primary font-semibold">Full Name</span>
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  type="text"
                  className="w-full border-1 border-[color:var(--bg-700)] bg-white dark:bg-[var(--bg-800)] outline-none rounded-lg px-4 py-1"
                />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-primary font-semibold">Email</span>
                <input
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  type="email"
                  className="w-full border-1 border-[color:var(--bg-700)] bg-white dark:bg-[var(--bg-800)] outline-none rounded-lg px-4 py-1"
                />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-primary font-semibold">Message</span>
                <textarea
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  className="w-full border-1 border-[color:var(--bg-700)] bg-white dark:bg-[var(--bg-800)] focus:outline-none rounded-lg px-4 py-1"
                />
              </div>

              <button
                disabled={isLoading}
                onClick={handleSubmit}
                className="w-[200px] h-[40px] cursor-pointer font-medium bg-[var(--text-primary)] text-[var(--text-inverse)] rounded-full flex items-center justify-center gap-2">
                <IconSend className="w-4 h-4" />
                Send Message
              </button>
            </div>
            <div className="flex flex-col gap-2 w-full mt-12 md:mt-0 md:p-12">
              <div className="gap-2 bg-[var(--bg-800)] flex flex-col items-start justify-start rounded-2xl w-full min-h-[320px] p-8">
                <div className="flex items-center gap-2 bg-[var(--highlight)]/15 px-4 py-1 rounded-2xl">
                  <span className="pulse bg-[var(--highlight)] w-2 h-2 rounded-full"></span>
                  <span className="text-xs text-[var(--text-primary)]">Currently available for remote projects</span>
                </div>
                <div className="text-2xl font-bold mt-4 text-[var(--text-primary)]">Connect, Collaborate, Create, Grow</div>
                <p className="text-md text-[var(--text-secondary)] mt-6">
                  <span className="text-primary font-semibold">Email:</span> iamhussain.dev@gmail.com
                </p>
                <p className="text-md text-[var(--text-secondary)]">
                  <span className="text-primary font-semibold">Phone:</span> +91 9924330642
                </p>

                <p className="text-md text-[var(--text-secondary)]">
                  I&apos;m always open to new conversations — whether you have a project in mind, a collaboration opportunity, or simply want to connect. Feel free to reach out, and I&apos;ll get back
                  to you as soon as I can. Looking forward to hearing from you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default ContactForm
