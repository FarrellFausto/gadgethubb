import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useState } from 'react';
import { Search } from 'lucide-react';

function ProductsPage({ onToggleWishlist, isInWishlist }) {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Smartphone', 'Laptop', 'Tablet', 'Audio', 'Wearable', 'Camera', 'Gaming'];

    const filteredProducts = products.filter(product => {
        const matchCategory = selectedCategory === 'All' || product.category === selectedCategory;
        const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    if (selectedProduct) {
        return (
            <div style={{ minHeight: '100vh', background: '#f8fafc', paddingBottom: '4rem' }}>
                <div style={{
                    background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
                    padding: '2rem 0',
                    color: 'white'
                }}>
                    <div className="container">
                        <button
                            onClick={() => setSelectedProduct(null)}
                            style={{
                                background: 'rgba(255, 255, 255, 0.2)',
                                color: 'white',
                                border: 'none',
                                padding: '0.5rem 1.5rem',
                                borderRadius: '0.5rem',
                                cursor: 'pointer',
                                fontSize: '1rem',
                                fontWeight: '600',
                                marginBottom: '1rem'
                            }}
                        >
                            ← Kembali
                        </button>
                        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>
                            {selectedProduct.name}
                        </h1>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{
                                background: 'rgba(255, 255, 255, 0.2)',
                                padding: '0.25rem 1rem',
                                borderRadius: '1rem',
                                fontSize: '0.875rem'
                            }}>
                                {selectedProduct.category}
                            </span>
                            <span style={{ fontSize: '1.125rem' }}>⭐ {selectedProduct.rating}</span>
                        </div>
                    </div>
                </div>

                <div className="container" style={{ marginTop: '-2rem' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '2rem'
                    }}>
                        <div>
                            <img
                                src={selectedProduct.image}
                                alt={selectedProduct.name}
                                style={{
                                    width: '100%',
                                    borderRadius: '1rem',
                                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)'
                                }}
                            />
                        </div>

                        <div>
                            <div className="card" style={{ marginBottom: '1rem' }}>
                                <div style={{
                                    fontSize: '2.5rem',
                                    fontWeight: '800',
                                    background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    marginBottom: '1rem'
                                }}>
                                    {new Intl.NumberFormat('id-ID', {
                                        style: 'currency',
                                        currency: 'IDR',
                                        minimumFractionDigits: 0
                                    }).format(selectedProduct.price)}
                                </div>
                                <p style={{ color: '#64748b', lineHeight: '1.75', marginBottom: '1.5rem' }}>
                                    {selectedProduct.description}
                                </p>
                                <button
                                    className="btn btn-primary"
                                    style={{ width: '100%', fontSize: '1.125rem' }}
                                    onClick={() => {
                                        const confirmation = window.confirm(
                                            `🛒 Beli ${selectedProduct.name}?\n\nHarga: ${new Intl.NumberFormat('id-ID', {
                                                style: 'currency',
                                                currency: 'IDR',
                                                minimumFractionDigits: 0
                                            }).format(selectedProduct.price)}`
                                        );
                                        if (confirmation) {
                                            alert('✅ Pesanan berhasil! Kami akan segera menghubungi Anda.');
                                        }
                                    }}
                                >
                                    🛒 Beli Sekarang
                                </button>
                            </div>

                            <div className="card">
                                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem' }}>
                                    Spesifikasi
                                </h3>
                                {Object.entries(selectedProduct.specs).map(([key, value]) => (
                                    <div key={key} style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        padding: '0.75rem 0',
                                        borderBottom: '1px solid #e2e8f0'
                                    }}>
                                        <span style={{ color: '#64748b', textTransform: 'capitalize' }}>
                                            {key.replace(/([A-Z])/g, ' $1').trim()}
                                        </span>
                                        <span style={{ fontWeight: '600', color: '#1e293b', textAlign: 'right' }}>
                                            {value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: '#f8fafc', paddingBottom: '4rem' }}>
            <div style={{
                background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
                padding: '3rem 0',
                color: 'white'
            }}>
                <div className="container">
                    <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>
                        Semua Produk
                    </h1>
                    <p style={{ fontSize: '1.125rem', opacity: 0.9 }}>
                        {filteredProducts.length} produk tersedia
                    </p>
                </div>
            </div>

            <div className="container" style={{ padding: '2rem 1rem' }}>
                {/* Search Bar */}
                <div style={{ marginBottom: '2rem' }}>
                    <div style={{
                        background: 'white',
                        padding: '1rem',
                        borderRadius: '1rem',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)',
                        marginBottom: '1.5rem'
                    }}>
                        <div style={{ position: 'relative' }}>
                            <Search
                                style={{
                                    position: 'absolute',
                                    left: '1rem',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: '#94a3b8'
                                }}
                                size={20}
                            />
                            <input
                                type="text"
                                placeholder="Cari produk..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem 0.75rem 3rem',
                                    border: '2px solid #e2e8f0',
                                    borderRadius: '0.75rem',
                                    fontSize: '1rem',
                                    outline: 'none'
                                }}
                            />
                        </div>
                    </div>

                    {/* Category Filter */}
                    <div style={{
                        display: 'flex',
                        gap: '0.75rem',
                        overflowX: 'auto',
                        paddingBottom: '0.5rem'
                    }}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                style={{
                                    background: selectedCategory === cat
                                        ? 'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)'
                                        : 'white',
                                    color: selectedCategory === cat ? 'white' : '#64748b',
                                    border: selectedCategory === cat ? 'none' : '2px solid #e2e8f0',
                                    padding: '0.5rem 1.5rem',
                                    borderRadius: '0.75rem',
                                    cursor: 'pointer',
                                    fontSize: '0.875rem',
                                    fontWeight: '600',
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Products Grid */}
                {filteredProducts.length > 0 ? (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                        gap: '2rem'
                    }}>
                        {filteredProducts.map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onViewDetail={() => setSelectedProduct(product)}
                                onToggleWishlist={onToggleWishlist}
                                isInWishlist={isInWishlist}
                            />
                        ))}
                    </div>
                ) : (
                    <div style={{
                        textAlign: 'center',
                        padding: '4rem 2rem',
                        color: '#64748b'
                    }}>
                        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                            Produk tidak ditemukan
                        </h3>
                        <p>Coba kata kunci atau kategori lain</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ProductsPage;