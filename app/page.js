'use client'
import { useEffect, useState } from 'react'

export default function Home() {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState({ name: '', age: '', kelas: '', jurusan: '' })
  const [editId, setEditId] = useState(null)

  async function refresh() {
    const res = await fetch('/api/students', {
      headers: { 'x-api-key': process.env.NEXT_PUBLIC_API_KEY || '' }
    })
    setStudents(await res.json())
  }

  useEffect(() => { refresh() }, [])

  async function addStudent(e) {
    e.preventDefault()
    if (editId) {
      await fetch(`/api/students?id=${editId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'x-api-key': process.env.NEXT_PUBLIC_API_KEY || ''
        },
        body: JSON.stringify(form)
      })
      setEditId(null)
    } else {
      await fetch('/api/students', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'x-api-key': process.env.NEXT_PUBLIC_API_KEY || ''
        },
        body: JSON.stringify(form)
      })
    }
    setForm({ name: '', age: '', kelas: '', jurusan: '' })
    refresh()
  }

  async function remove(id) {
    await fetch(`/api/students?id=${id}`, {
      method: 'DELETE',
      headers: { 'x-api-key': process.env.NEXT_PUBLIC_API_KEY || '' }
    })
    refresh()
  }

  function edit(student) {
    setForm({
      name: student.name,
      age: student.age,
      kelas: student.kelas,
      jurusan: student.jurusan
    })
    setEditId(student._id)
  }

  return (
    <main style={{
      maxWidth: 1000,
      margin: '0 auto',
      padding: 'clamp(20px, 5vw, 40px)',
      fontFamily: '"Noto Serif JP", serif',
      minHeight: '100vh',
      boxSizing: 'border-box',
      width: '100%',
      position: 'relative',
    }}>
      {/* Sakura petals background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          radial-gradient(2px 2px at 20px 30px, #FFB6C1, transparent),
          radial-gradient(2px 2px at 40px 70px, #FFB6C1, transparent),
          radial-gradient(1px 1px at 90px 40px, #FFC0CB, transparent),
          radial-gradient(1px 1px at 130px 80px, #FFB6C1, transparent)
        `,
        backgroundRepeat: 'repeat',
        backgroundSize: '200px 100px',
        animation: 'sakura-fall 20s linear infinite',
        zIndex: 0,
        opacity: 0.3,
      }}></div>
      
      <div style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,248,255,0.9) 50%, rgba(240,240,240,0.95) 100%)',
        borderRadius: '20px',
        padding: 'clamp(30px, 6vw, 50px)',
        boxShadow: `
          0 10px 30px rgba(139, 69, 19, 0.3),
          inset 0 1px 0 rgba(255,255,255,0.8),
          0 0 60px rgba(139, 69, 19, 0.1)
        `,
        maxWidth: '100%',
        boxSizing: 'border-box',
        border: '3px solid rgba(139, 69, 19, 0.2)',
        position: 'relative',
        zIndex: 1,
        backdropFilter: 'blur(5px)',
      }}>
        <h1 style={{
          fontSize: 'clamp(2rem, 6vw, 3.5rem)',
          fontWeight: '700',
          color: '#8B4513',
          marginBottom: '8px',
          textAlign: 'center',
          fontFamily: '"Noto Serif JP", serif',
          letterSpacing: '3px',
        }}>Kelola Data Siswa</h1>
        
        <div style={{
          textAlign: 'center',
          fontSize: 'clamp(1rem, 3vw, 1.3rem)',
          color: '#A0522D',
          marginBottom: '8px',
          fontWeight: '600',
        }}>Student Management System</div>
        
        {/* Traditional line decoration */}
        <div style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent, #8B4513, #CD853F, #8B4513, transparent)',
          margin: '20px auto',
          maxWidth: '400px',
          opacity: 0.7,
        }}></div>
        
        <p style={{
          color: '#696969',
          textAlign: 'center',
          marginBottom: 'clamp(30px, 6vw, 40px)',
          fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
          fontStyle: 'italic',
          letterSpacing: '1px',
        }}>Sistem manajemen data siswa yang elegan dan mudah digunakan</p>
        
        <form onSubmit={addStudent} style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginBottom: 'clamp(30px, 6vw, 40px)'
        }}>
          <input 
            value={form.name} 
            onChange={e=>setForm({...form, name: e.target.value})} 
            placeholder="Nama Siswa" 
            required 
            style={{
              padding: 'clamp(14px, 4vw, 18px)',
              background: 'rgba(255,255,255,0.9)',
              border: '2px solid #D2B48C',
              borderRadius: '8px',
              fontSize: 'clamp(0.9rem, 3vw, 14px)',
              outline: 'none',
              transition: 'all 0.3s ease',
              boxSizing: 'border-box',
              color: '#2F4F4F',
              fontFamily: 'inherit',
              fontWeight: '400',
              boxShadow: 'inset 0 2px 4px rgba(139, 69, 19, 0.1)',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#8B4513';
              e.target.style.boxShadow = '0 0 8px rgba(139, 69, 19, 0.3), inset 0 2px 4px rgba(139, 69, 19, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#D2B48C';
              e.target.style.boxShadow = 'inset 0 2px 4px rgba(139, 69, 19, 0.1)';
            }}
          />
          <input 
            value={form.age} 
            onChange={e=>setForm({...form, age: e.target.value})} 
            placeholder="Umur" 
            type="number"
            required 
            style={{
              padding: 'clamp(14px, 4vw, 18px)',
              background: 'rgba(255,255,255,0.9)',
              border: '2px solid #D2B48C',
              borderRadius: '8px',
              fontSize: 'clamp(0.9rem, 3vw, 14px)',
              outline: 'none',
              transition: 'all 0.3s ease',
              boxSizing: 'border-box',
              color: '#2F4F4F',
              fontFamily: 'inherit',
              fontWeight: '400',
              boxShadow: 'inset 0 2px 4px rgba(139, 69, 19, 0.1)',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#8B4513';
              e.target.style.boxShadow = '0 0 8px rgba(139, 69, 19, 0.3), inset 0 2px 4px rgba(139, 69, 19, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#D2B48C';
              e.target.style.boxShadow = 'inset 0 2px 4px rgba(139, 69, 19, 0.1)';
            }}
          />
          <input 
            value={form.kelas} 
            onChange={e=>setForm({...form, kelas: e.target.value})} 
            placeholder="Kelas" 
            required 
            style={{
              padding: 'clamp(14px, 4vw, 18px)',
              background: 'rgba(255,255,255,0.9)',
              border: '2px solid #D2B48C',
              borderRadius: '8px',
              fontSize: 'clamp(0.9rem, 3vw, 14px)',
              outline: 'none',
              transition: 'all 0.3s ease',
              boxSizing: 'border-box',
              color: '#2F4F4F',
              fontFamily: 'inherit',
              fontWeight: '400',
              boxShadow: 'inset 0 2px 4px rgba(139, 69, 19, 0.1)',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#8B4513';
              e.target.style.boxShadow = '0 0 8px rgba(139, 69, 19, 0.3), inset 0 2px 4px rgba(139, 69, 19, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#D2B48C';
              e.target.style.boxShadow = 'inset 0 2px 4px rgba(139, 69, 19, 0.1)';
            }}
          />
          <input 
            value={form.jurusan} 
            onChange={e=>setForm({...form, jurusan: e.target.value})} 
            placeholder="Jurusan" 
            required 
            style={{
              padding: 'clamp(14px, 4vw, 18px)',
              background: 'rgba(255,255,255,0.9)',
              border: '2px solid #D2B48C',
              borderRadius: '8px',
              fontSize: 'clamp(0.9rem, 3vw, 14px)',
              outline: 'none',
              transition: 'all 0.3s ease',
              boxSizing: 'border-box',
              color: '#2F4F4F',
              fontFamily: 'inherit',
              fontWeight: '400',
              boxShadow: 'inset 0 2px 4px rgba(139, 69, 19, 0.1)',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#8B4513';
              e.target.style.boxShadow = '0 0 8px rgba(139, 69, 19, 0.3), inset 0 2px 4px rgba(139, 69, 19, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#D2B48C';
              e.target.style.boxShadow = 'inset 0 2px 4px rgba(139, 69, 19, 0.1)';
            }}
          />
          <button style={{
            gridColumn: '1 / -1',
            padding: 'clamp(16px, 4vw, 20px) clamp(24px, 7vw, 36px)',
            background: 'linear-gradient(135deg, #8B4513 0%, #CD853F 100%)',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '8px',
            fontSize: 'clamp(1rem, 3.5vw, 16px)',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            letterSpacing: '1px',
            boxShadow: '0 4px 15px rgba(139, 69, 19, 0.3)',
            fontFamily: 'inherit',
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-2px)'
            e.target.style.boxShadow = '0 6px 20px rgba(139, 69, 19, 0.4)'
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)'
            e.target.style.boxShadow = '0 4px 15px rgba(139, 69, 19, 0.3)'
          }}>
            {editId ? '📝 Update Data Siswa' : '➕ Tambah Siswa Baru'}
          </button>
        </form>
        
        {students.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: 'clamp(40px, 10vw, 60px) 20px',
            color: '#696969',
            background: 'rgba(139, 69, 19, 0.05)',
            borderRadius: '12px',
            border: '2px dashed rgba(139, 69, 19, 0.2)',
          }}>
            <div style={{
              fontSize: 'clamp(3rem, 10vw, 4rem)', 
              marginBottom: '20px',
              filter: 'sepia(0.5)',
            }}>🏫</div>
            <p style={{
              fontSize: 'clamp(1.1rem, 4vw, 1.3rem)',
              fontWeight: '600',
              marginBottom: '8px',
            }}>Belum Ada Data Siswa</p>
            <p style={{
              fontSize: 'clamp(0.9rem, 3vw, 1rem)',
              color: '#A0522D',
              fontStyle: 'italic',
            }}>Silakan tambahkan data siswa pertama</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gap: 'clamp(16px, 3vw, 20px)',
          }}>
            {students.map((student) => (
              <div key={student._id} style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto auto',
                alignItems: 'center',
                gap: 'clamp(15px, 4vw, 20px)',
                padding: 'clamp(20px, 4vw, 25px)',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(248,248,255,0.8) 100%)',
                border: '2px solid rgba(139, 69, 19, 0.2)',
                borderRadius: '12px',
                transition: 'all 0.3s ease',
                boxSizing: 'border-box',
                boxShadow: '0 2px 10px rgba(139, 69, 19, 0.1)',
                position: 'relative',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.boxShadow = '0 5px 20px rgba(139, 69, 19, 0.2)'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(139, 69, 19, 0.1)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}>
                
                <div style={{
                  display: 'grid',
                  gap: '10px',
                  minWidth: 0,
                }}>
                  <div style={{
                    fontSize: 'clamp(1.2rem, 4vw, 1.4rem)',
                    fontWeight: '600',
                    color: '#8B4513',
                    letterSpacing: '1px',
                    wordBreak: 'break-word',
                  }}>
                    🎓 {student.name}
                  </div>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                    gap: '8px',
                    fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)',
                    color: '#2F4F4F',
                    fontWeight: '400',
                  }}>
                    <span>🌸 {student.age} Tahun</span>
                    <span>🏛️ Kelas {student.kelas}</span>
                    <span>📚 {student.jurusan}</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => edit(student)}
                  style={{
                    padding: 'clamp(10px, 3vw, 14px) clamp(16px, 4vw, 20px)',
                    background: 'linear-gradient(135deg, #228B22 0%, #32CD32 100%)',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: 'clamp(0.75rem, 2vw, 0.85rem)',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    letterSpacing: '0.5px',
                    boxShadow: '0 2px 8px rgba(34, 139, 34, 0.3)',
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-1px)'
                    e.target.style.boxShadow = '0 4px 12px rgba(34, 139, 34, 0.4)'
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)'
                    e.target.style.boxShadow = '0 2px 8px rgba(34, 139, 34, 0.3)'
                  }}
                >
                  ✏️ Edit
                </button>
                
                <button 
                  onClick={() => remove(student._id)}
                  style={{
                    padding: 'clamp(10px, 3vw, 14px) clamp(16px, 4vw, 20px)',
                    background: 'linear-gradient(135deg, #CD853F 0%, #D2691E 100%)',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: 'clamp(0.75rem, 2vw, 0.85rem)',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    letterSpacing: '0.5px',
                    boxShadow: '0 2px 8px rgba(205, 133, 63, 0.3)',
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-1px)'
                    e.target.style.boxShadow = '0 4px 12px rgba(205, 133, 63, 0.4)'
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)'
                    e.target.style.boxShadow = '0 2px 8px rgba(205, 133, 63, 0.3)'
                  }}
                >
                  🗑️ Hapus
                </button>
              </div>
            ))}
          </div>
        )}
        
        <div style={{
          marginTop: 'clamp(30px, 6vw, 40px)',
          paddingTop: 'clamp(20px, 4vw, 28px)',
          borderTop: '2px solid rgba(139, 69, 19, 0.2)',
          textAlign: 'center',
          color: '#696969',
          fontSize: 'clamp(0.9rem, 2.8vw, 14px)',
          background: 'rgba(139, 69, 19, 0.03)',
          padding: 'clamp(20px, 4vw, 30px)',
          borderRadius: '12px',
          boxShadow: 'inset 0 2px 4px rgba(139, 69, 19, 0.1)',
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-around',
            flexWrap: 'wrap',
            gap: 'clamp(20px, 4vw, 30px)',
            marginBottom: '20px',
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              minWidth: 'clamp(100px, 20vw, 140px)',
            }}>
              <div style={{
                fontSize: 'clamp(1.8rem, 4vw, 2.2rem)',
                color: '#8B4513',
                fontWeight: '700',
                marginBottom: '5px',
              }}>{students.length}</div>
              <div style={{
                fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                color: '#A0522D',
                fontWeight: '500',
                letterSpacing: '1px',
              }}>Total Siswa</div>
            </div>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              minWidth: 'clamp(100px, 20vw, 140px)',
            }}>
              <div style={{
                fontSize: 'clamp(1.8rem, 4vw, 2.2rem)',
                color: '#228B22',
                fontWeight: '700',
                marginBottom: '5px',
              }}>{new Set(students.map(s => s.kelas)).size}</div>
              <div style={{
                fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                color: '#A0522D',
                fontWeight: '500',
                letterSpacing: '1px',
              }}>Jumlah Kelas</div>
            </div>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              minWidth: 'clamp(100px, 20vw, 140px)',
            }}>
              <div style={{
                fontSize: 'clamp(1.8rem, 4vw, 2.2rem)',
                color: '#CD853F',
                fontWeight: '700',
                marginBottom: '5px',
              }}>{new Set(students.map(s => s.jurusan)).size}</div>
              <div style={{
                fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                color: '#A0522D',
                fontWeight: '500',
                letterSpacing: '1px',
              }}>Jumlah Jurusan</div>
            </div>
          </div>
          
          <div style={{
            fontSize: 'clamp(0.7rem, 2vw, 0.8rem)',
            color: '#8B4513',
            letterSpacing: '2px',
            fontWeight: '400',
            borderTop: '1px solid rgba(139, 69, 19, 0.1)',
            paddingTop: '15px',
            fontStyle: 'italic',
          }}>
            🌸 Student Management System v1.0 • Dibuat dengan desain elegan 🌸
          </div>
        </div>
      </div>
    </main>
  )
}
