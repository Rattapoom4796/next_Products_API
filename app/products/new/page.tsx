'use client'

import { useState, useEffect } from 'react'

type Category = {
  id: number
  name: string
}

export default function AddProductPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState<number | ''>('')
  const [categoryId, setCategoryId] = useState<number | ''>('')
  const [newCategoryName, setNewCategoryName] = useState('')

  useEffect(() => {
    fetchCategories()
  }, [])

  async function fetchCategories() {
    try {
      const res = await fetch('/api/categories')
      const data = await res.json()
      setCategories(data)
    } catch (error) {
      console.error(error)
    }
  }

  // ฟังก์ชันเพิ่มหมวดหมู่ใหม่
  async function handleAddCategory() {
    if (!newCategoryName.trim()) {
      alert('กรุณากรอกชื่อหมวดหมู่')
      return
    }
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newCategoryName }),
      })
      if (!res.ok) {
        alert('เพิ่มหมวดหมู่ไม่สำเร็จ')
        return
      }
      alert('เพิ่มหมวดหมู่สำเร็จ!')
      setNewCategoryName('')
      fetchCategories() // โหลดหมวดหมู่ใหม่ เพื่อแสดงใน dropdown
    } catch (error) {
      console.error(error)
      alert('เกิดข้อผิดพลาดในการเพิ่มหมวดหมู่')
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name || !description || !price || !categoryId) {
      alert('กรุณากรอกข้อมูลให้ครบทุกช่อง')
      return
    }

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          description,
          price: Number(price),
          categoryId: Number(categoryId),
        }),
      })

      if (!res.ok) {
        alert('เพิ่มสินค้าไม่สำเร็จ')
        return
      }

      alert('เพิ่มสินค้าสำเร็จ!')
      window.location.href = '/products'
    } catch (error) {
      console.error(error)
      alert('เกิดข้อผิดพลาดในการเพิ่มสินค้า')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6 flex items-center justify-center">
  <div className="p-8 max-w-lg w-full mx-auto space-y-8 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200/50">
    {/* Header */}
    <div className="text-center">
      <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white text-lg shadow-sm mx-auto mb-4">
        +
      </div>
      <h1 className="text-2xl font-semibold text-slate-800">
        เพิ่มสินค้าใหม่
      </h1>
      <p className="text-slate-600 mt-2 text-sm">เติมข้อมูลสินค้าของคุณ</p>
    </div>

    {/* ฟอร์มเพิ่มสินค้า */}
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          ชื่อสินค้า
        </label>
        <input
          type="text"
          placeholder="ระบุชื่อสินค้า..."
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          รายละเอียด
        </label>
        <textarea
          placeholder="อธิบายรายละเอียดสินค้า..."
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows={3}
          className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          ราคา
        </label>
        <div className="relative">
          <input
            type="number"
            placeholder="0"
            value={price}
            onChange={e => setPrice(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full px-4 py-3 pl-10 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          />
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500">
            ฿
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          หมวดหมู่
        </label>
        <div className="relative">
          <select
            value={categoryId}
            onChange={e => setCategoryId(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full appearance-none px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          >
            <option value="">เลือกหมวดหมู่...</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
            <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      <button 
        type="submit" 
        className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-sm transition-all duration-200 hover:shadow-md font-medium"
      >
        เพิ่มสินค้า
      </button>
    </form>

    {/* Divider */}
    <div className="relative">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-slate-200"></div>
      </div>
      <div className="relative flex justify-center text-sm">
        <span className="px-3 bg-white text-slate-500">หรือ</span>
      </div>
    </div>

    {/* ฟอร์มเพิ่มหมวดหมู่ใหม่ */}
    <div className="p-6 bg-blue-50/50 rounded-xl border border-blue-100">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white text-sm">
          📁
        </div>
        <h2 className="text-lg font-medium text-slate-800">เพิ่มหมวดหมู่ใหม่</h2>
      </div>
      
      <div className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="ชื่อหมวดหมู่ใหม่..."
            value={newCategoryName}
            onChange={e => setNewCategoryName(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          />
        </div>
        
        <button
          onClick={handleAddCategory}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg shadow-sm transition-all duration-200 hover:shadow-md font-medium"
        >
          สร้างหมวดหมู่
        </button>
      </div>
    </div>
  </div>
</div>
  )
}