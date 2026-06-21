"use client"
import React, { useState, Suspense } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function GenerateForm() {
  const searchParams = useSearchParams()

  const [links, setLinks] = useState([{ link: "", linktext: "" }])
  const [handle, sethandle] = useState(searchParams.get('handle') || "")
  const [pic, setpic] = useState("")
  const [desc, setdesc] = useState("")
  const [loading, setLoading] = useState(false)
  const [created, setCreated] = useState(false)

  const handleChange = (index, link, linktext) => {
    setLinks((initialLinks) => {
      return initialLinks.map((item, i) => {
        if (i == index) return { link, linktext }
        else return item
      })
    })
  }

  const addLink = () => {
    setLinks(links.concat([{ link: "", linktext: "" }]))
  }

  const removeLink = (index) => {
    setLinks(links.filter((_, i) => i !== index))
  }

  const submitLinks = async () => {
    setLoading(true)
    try {
      const myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");

      const raw = JSON.stringify({
        links: links.filter(l => l.link && l.linktext),
        handle: handle,
        pic: pic,
        desc: desc
      });

      const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow"
      };

      const r = await fetch("/api/add", requestOptions)
      const result = await r.json()
      if (result.success) {
        toast.success(result.message)
        setCreated(true)
      }
      else {
        toast.error(result.message)
      }
    } catch (error) {
      toast.error("Something went wrong. Please try again.")
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const isFormValid = handle.trim() !== "" && pic.trim() !== "" && links.length > 0 && links[0].linktext.trim() !== ""

  if (created) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#c5e222' }}>
        <div className="bg-white rounded-3xl p-12 max-w-lg text-center shadow-2xl">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="text-3xl font-black text-[#1c3a12] mb-3">Your Linktree is live!</h1>
          <p className="text-gray-600 mb-8">Share your unique link with the world</p>
          <div className="bg-gray-100 rounded-full px-6 py-3 flex items-center justify-center gap-2 mb-8">
            <span className="text-gray-500 text-sm">linktr.ee/</span>
            <span className="font-bold text-[#1c3a12]">{handle}</span>
          </div>
          <div className="flex gap-3 justify-center">
            <Link href={`/${handle}`}
              className="bg-[#1c3a12] text-white rounded-full px-8 py-3 font-bold text-sm hover:bg-[#2d5a1b] transition-colors">
              View your Linktree
            </Link>
            <Link href="/"
              className="bg-gray-100 text-gray-700 rounded-full px-8 py-3 font-bold text-sm hover:bg-gray-200 transition-colors">
              Back to Home
            </Link>
          </div>
        </div>
        <ToastContainer />
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-28 pb-16" style={{ backgroundColor: '#eff0ec' }}>
      <div className="max-w-4xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-[#1c3a12] mb-3">Create your Linktree</h1>
          <p className="text-gray-500 text-lg">Set up your page in just a few steps</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm">

          {/* Step 1: Handle */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#c5e222] flex items-center justify-center font-bold text-sm text-[#1c3a12]">1</div>
              <h2 className="text-xl font-bold text-gray-900">Claim your handle</h2>
            </div>
            <div className="flex items-center bg-gray-100 rounded-full px-5 py-1 max-w-md ml-11">
              <span className="text-gray-400 text-sm font-medium whitespace-nowrap">linktr.ee/</span>
              <input
                value={handle}
                onChange={e => sethandle(e.target.value)}
                className="flex-1 py-3 pl-1 text-gray-800 bg-transparent focus:outline-none text-sm"
                type="text"
                placeholder="yourname"
              />
            </div>
          </div>

          {/* Step 2: Links */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#c5e222] flex items-center justify-center font-bold text-sm text-[#1c3a12]">2</div>
              <h2 className="text-xl font-bold text-gray-900">Add your links</h2>
            </div>
            <div className="ml-11 space-y-3">
              {links && links.map((item, index) => (
                <div key={index} className="flex gap-3 items-center">
                  <input
                    value={item.linktext || ""}
                    onChange={e => handleChange(index, item.link, e.target.value)}
                    className="flex-1 px-4 py-3 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#c5e222] transition-all"
                    type="text"
                    placeholder="Link title"
                  />
                  <input
                    value={item.link || ""}
                    onChange={e => handleChange(index, e.target.value, item.linktext)}
                    className="flex-1 px-4 py-3 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#c5e222] transition-all"
                    type="text"
                    placeholder="https://..."
                  />
                  {links.length > 1 && (
                    <button
                      onClick={() => removeLink(index)}
                      className="w-9 h-9 rounded-full bg-red-50 text-red-400 flex items-center justify-center hover:bg-red-100 transition-colors flex-shrink-0"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addLink()}
                className="bg-gray-900 text-white rounded-full px-6 py-2.5 text-sm font-semibold hover:bg-gray-700 transition-colors"
              >
                + Add link
              </button>
            </div>
          </div>

          {/* Step 3: Profile */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#c5e222] flex items-center justify-center font-bold text-sm text-[#1c3a12]">3</div>
              <h2 className="text-xl font-bold text-gray-900">Add your profile</h2>
            </div>
            <div className="ml-11 space-y-3">
              <input
                value={pic || ""}
                onChange={e => setpic(e.target.value)}
                className="w-full max-w-md px-4 py-3 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#c5e222] transition-all"
                type="text"
                placeholder="Profile picture URL"
              />
              <input
                value={desc || ""}
                onChange={e => setdesc(e.target.value)}
                className="w-full max-w-md px-4 py-3 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#c5e222] transition-all"
                type="text"
                placeholder="Short bio / description"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="ml-11">
            <button
              disabled={!isFormValid || loading}
              onClick={() => submitLinks()}
              className="bg-[#1c3a12] text-white rounded-full px-10 py-4 font-bold text-sm hover:bg-[#2d5a1b] transition-all duration-200 hover:scale-105 disabled:opacity-40 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-lg"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Creating...
                </span>
              ) : "Create your Linktree"}
            </button>
          </div>
        </div>
      </div>
      <ToastContainer
        position="bottom-right"
        theme="colored"
        toastStyle={{ borderRadius: '12px' }}
      />
    </div>
  )
}

const Generate = () => {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#eff0ec' }}>
        <div className="animate-spin h-8 w-8 border-4 border-[#c5e222] border-t-transparent rounded-full" />
      </div>
    }>
      <GenerateForm />
    </Suspense>
  )
}

export default Generate