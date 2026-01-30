import React, { useState, useEffect } from 'react';
import { Camera, MapPin, Heart, ShoppingCart, User, Search, Phone, Clock, Star, Filter, ChevronRight, Home, Package } from 'lucide-react';

// 主应用组件
export default function PetShopMiniApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 模拟数据
  const shopInfo = {
    name: "爱宠之家宠物生活馆",
    rating: 4.9,
    reviews: 2847,
    distance: "1.2km",
    address: "朝阳区建国路88号SOHO现代城",
    phone: "400-888-6666",
    hours: "09:00 - 21:00",
    tags: ["五星好评", "专业团队", "环境整洁"]
  };

  const services = [
    {
      id: 1,
      category: 'grooming',
      name: '精致SPA洗护套餐',
      price: 158,
      originalPrice: 228,
      image: '🛁',
      rating: 4.9,
      sales: 1523,
      description: '深层清洁+护毛素+吹干造型',
      duration: '90分钟',
      tag: '爆款'
    },
    {
      id: 2,
      category: 'grooming',
      name: '专业美容造型',
      price: 288,
      originalPrice: 388,
      image: '✂️',
      rating: 4.8,
      sales: 892,
      description: '造型设计+修剪+染色',
      duration: '120分钟',
      tag: '热销'
    },
    {
      id: 3,
      category: 'grooming',
      name: '基础洗澡服务',
      price: 88,
      originalPrice: 128,
      image: '🚿',
      rating: 4.7,
      sales: 3241,
      description: '温和清洁+基础吹干',
      duration: '45分钟',
      tag: '实惠'
    },
    {
      id: 4,
      category: 'grooming',
      name: '药浴护理套餐',
      price: 198,
      originalPrice: 268,
      image: '💊',
      rating: 4.9,
      sales: 567,
      description: '除螨杀菌+皮肤护理',
      duration: '60分钟',
      tag: '推荐'
    }
  ];

  const products = [
    {
      id: 101,
      category: 'snacks',
      name: '澳洲进口冻干鸡肉粒',
      price: 68,
      originalPrice: 98,
      image: '🍖',
      rating: 4.9,
      sales: 5234,
      stock: 156,
      tag: '畅销'
    },
    {
      id: 102,
      category: 'snacks',
      name: '新西兰羊肉棒',
      price: 45,
      originalPrice: 65,
      image: '🥓',
      rating: 4.8,
      sales: 3421,
      stock: 289,
      tag: '新品'
    },
    {
      id: 103,
      category: 'toys',
      name: '智能益智玩具球',
      price: 128,
      originalPrice: 178,
      image: '⚽',
      rating: 4.7,
      sales: 1876,
      stock: 78,
      tag: '热销'
    },
    {
      id: 104,
      category: 'toys',
      name: '互动逗猫棒套装',
      price: 39,
      originalPrice: 59,
      image: '🎣',
      rating: 4.8,
      sales: 4567,
      stock: 234,
      tag: '特惠'
    },
    {
      id: 105,
      category: 'snacks',
      name: '营养磨牙棒礼盒',
      price: 88,
      originalPrice: 128,
      image: '🦴',
      rating: 4.9,
      sales: 2341,
      stock: 145,
      tag: '推荐'
    },
    {
      id: 106,
      category: 'toys',
      name: '电动激光逗猫器',
      price: 99,
      originalPrice: 149,
      image: '🔦',
      rating: 4.6,
      sales: 987,
      stock: 56,
      tag: '科技'
    }
  ];

  const categories = [
    { id: 'all', name: '全部', icon: '🏠' },
    { id: 'grooming', name: '洗护美容', icon: '✨' },
    { id: 'snacks', name: '零食', icon: '🍖' },
    { id: 'toys', name: '玩具', icon: '🎾' }
  ];

  // 购物车操作
  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? {...i, quantity: i.quantity + 1} : i);
      }
      return [...prev, {...item, quantity: 1}];
    });
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const filteredItems = selectedCategory === 'all' 
    ? [...services, ...products]
    : selectedCategory === 'grooming'
    ? services
    : products.filter(p => p.category === selectedCategory);

  return (
    <div style={{
      fontFamily: "'Noto Sans SC', 'PingFang SC', -apple-system, sans-serif",
      maxWidth: '480px',
      margin: '0 auto',
      background: 'linear-gradient(180deg, #FFF5F0 0%, #FFFFFF 100%)',
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* 装饰背景 */}
      <div style={{
        position: 'fixed',
        top: '-100px',
        right: '-100px',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(255,150,100,0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 0
      }}/>
      <div style={{
        position: 'fixed',
        bottom: '-150px',
        left: '-150px',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(100,180,255,0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 0
      }}/>

      {/* 内容容器 */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        
        {/* 顶部导航栏 */}
        <div style={{
          background: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(10px)' : 'none',
          padding: '16px 20px',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          transition: 'all 0.3s ease',
          borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : 'none'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={20} color="#FF6B3D" />
              <span style={{ fontSize: '15px', fontWeight: 600, color: '#1a1a1a' }}>
                朝阳区
              </span>
              <ChevronRight size={16} color="#999" />
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              <Search size={22} color="#333" style={{ cursor: 'pointer' }} />
              <div style={{ position: 'relative' }}>
                <ShoppingCart size={22} color="#333" style={{ cursor: 'pointer' }} />
                {cart.length > 0 && (
                  <div style={{
                    position: 'absolute',
                    top: '-6px',
                    right: '-6px',
                    background: '#FF4D4F',
                    color: 'white',
                    borderRadius: '10px',
                    padding: '2px 6px',
                    fontSize: '11px',
                    fontWeight: 'bold',
                    minWidth: '18px',
                    textAlign: 'center'
                  }}>
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 店铺信息卡片 */}
        {activeTab === 'home' && (
          <div style={{
            margin: '16px 20px',
            background: 'linear-gradient(135deg, #FF8A5B 0%, #FF6B3D 100%)',
            borderRadius: '20px',
            padding: '24px',
            color: 'white',
            boxShadow: '0 8px 24px rgba(255,107,61,0.25)',
            animation: 'slideDown 0.5s ease'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ flex: 1 }}>
                <h1 style={{ 
                  margin: '0 0 8px 0', 
                  fontSize: '22px', 
                  fontWeight: 700,
                  letterSpacing: '-0.5px'
                }}>
                  {shopInfo.name}
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={16} fill="white" />
                    <span style={{ fontSize: '16px', fontWeight: 600 }}>{shopInfo.rating}</span>
                    <span style={{ fontSize: '13px', opacity: 0.9 }}>({shopInfo.reviews}条)</span>
                  </div>
                  <div style={{ 
                    background: 'rgba(255,255,255,0.25)', 
                    padding: '4px 10px', 
                    borderRadius: '12px',
                    fontSize: '13px',
                    fontWeight: 500
                  }}>
                    {shopInfo.distance}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {shopInfo.tags.map((tag, idx) => (
                    <span key={idx} style={{
                      background: 'rgba(255,255,255,0.2)',
                      padding: '4px 12px',
                      borderRadius: '10px',
                      fontSize: '12px',
                      fontWeight: 500,
                      border: '1px solid rgba(255,255,255,0.3)'
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ 
                background: 'rgba(255,255,255,0.25)',
                borderRadius: '16px',
                padding: '12px',
                backdropFilter: 'blur(10px)'
              }}>
                <Phone size={24} />
              </div>
            </div>
            
            <div style={{ 
              marginTop: '16px', 
              paddingTop: '16px', 
              borderTop: '1px solid rgba(255,255,255,0.2)',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '13px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={16} />
                <span>{shopInfo.hours}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={16} />
                <span>查看地图</span>
              </div>
            </div>
          </div>
        )}

        {/* 分类导航 */}
        {activeTab === 'home' && (
          <div style={{
            display: 'flex',
            gap: '12px',
            padding: '0 20px 20px',
            overflowX: 'auto',
            msOverflowStyle: 'none',
            scrollbarWidth: 'none'
          }}>
            {categories.map((cat, idx) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  flex: '0 0 auto',
                  padding: '12px 24px',
                  borderRadius: '16px',
                  border: 'none',
                  background: selectedCategory === cat.id 
                    ? 'linear-gradient(135deg, #FF8A5B 0%, #FF6B3D 100%)'
                    : 'white',
                  color: selectedCategory === cat.id ? 'white' : '#666',
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: selectedCategory === cat.id 
                    ? '0 4px 12px rgba(255,107,61,0.3)'
                    : '0 2px 8px rgba(0,0,0,0.06)',
                  whiteSpace: 'nowrap',
                  animation: `slideIn 0.4s ease ${idx * 0.1}s both`
                }}
              >
                <span style={{ marginRight: '6px' }}>{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
        )}

        {/* 服务/商品列表 */}
        {activeTab === 'home' && (
          <div style={{ padding: '0 20px 100px' }}>
            {filteredItems.map((item, idx) => (
              <div
                key={item.id}
                style={{
                  background: 'white',
                  borderRadius: '20px',
                  padding: '16px',
                  marginBottom: '16px',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  animation: `fadeInUp 0.5s ease ${idx * 0.1}s both`
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ display: 'flex', gap: '16px' }}>
                  {/* 图片区域 */}
                  <div style={{
                    width: '100px',
                    height: '100px',
                    background: 'linear-gradient(135deg, #FFE8DC 0%, #FFD4C4 100%)',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '48px',
                    flexShrink: 0,
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    {item.image}
                    {item.tag && (
                      <div style={{
                        position: 'absolute',
                        top: '8px',
                        left: '8px',
                        background: 'linear-gradient(135deg, #FF6B3D 0%, #FF4D4F 100%)',
                        color: 'white',
                        padding: '4px 10px',
                        borderRadius: '8px',
                        fontSize: '11px',
                        fontWeight: 700,
                        boxShadow: '0 2px 8px rgba(255,107,61,0.4)'
                      }}>
                        {item.tag}
                      </div>
                    )}
                  </div>

                  {/* 信息区域 */}
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <h3 style={{ 
                        margin: '0 0 6px 0', 
                        fontSize: '16px', 
                        fontWeight: 700,
                        color: '#1a1a1a',
                        lineHeight: '1.3'
                      }}>
                        {item.name}
                      </h3>
                      <p style={{ 
                        margin: '0 0 8px 0', 
                        fontSize: '13px', 
                        color: '#999',
                        lineHeight: '1.4'
                      }}>
                        {item.description}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Star size={14} fill="#FFB800" color="#FFB800" />
                          <span style={{ fontSize: '13px', color: '#666', fontWeight: 600 }}>
                            {item.rating}
                          </span>
                        </div>
                        <span style={{ fontSize: '13px', color: '#999' }}>
                          已售{item.sales}
                        </span>
                        {item.duration && (
                          <span style={{ fontSize: '13px', color: '#999' }}>
                            {item.duration}
                          </span>
                        )}
                        {item.stock && (
                          <span style={{ fontSize: '13px', color: '#999' }}>
                            库存{item.stock}
                          </span>
                        )}
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                        <span style={{ 
                          fontSize: '20px', 
                          fontWeight: 800, 
                          color: '#FF6B3D',
                          fontFamily: "'DIN Alternate', sans-serif"
                        }}>
                          ¥{item.price}
                        </span>
                        <span style={{ 
                          fontSize: '13px', 
                          color: '#999', 
                          textDecoration: 'line-through' 
                        }}>
                          ¥{item.originalPrice}
                        </span>
                      </div>
                      
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(item.id);
                          }}
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '12px',
                            border: 'none',
                            background: favorites.includes(item.id) 
                              ? 'linear-gradient(135deg, #FF8A5B 0%, #FF6B3D 100%)'
                              : '#F5F5F5',
                            color: favorites.includes(item.id) ? 'white' : '#999',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          <Heart size={18} fill={favorites.includes(item.id) ? 'white' : 'none'} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(item);
                          }}
                          style={{
                            padding: '0 20px',
                            height: '36px',
                            borderRadius: '12px',
                            border: 'none',
                            background: 'linear-gradient(135deg, #FF8A5B 0%, #FF6B3D 100%)',
                            color: 'white',
                            fontWeight: 700,
                            fontSize: '14px',
                            cursor: 'pointer',
                            boxShadow: '0 4px 12px rgba(255,107,61,0.3)',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          预订
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 购物车页面 */}
        {activeTab === 'cart' && (
          <div style={{ padding: '20px', paddingBottom: '100px' }}>
            <h2 style={{ 
              fontSize: '24px', 
              fontWeight: 800, 
              marginBottom: '20px',
              color: '#1a1a1a'
            }}>
              购物车
            </h2>
            {cart.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                color: '#999'
              }}>
                <ShoppingCart size={64} color="#ddd" style={{ marginBottom: '16px' }} />
                <p style={{ fontSize: '16px' }}>购物车是空的</p>
                <p style={{ fontSize: '14px', marginTop: '8px' }}>快去选购心仪的服务和商品吧~</p>
              </div>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} style={{
                    background: 'white',
                    borderRadius: '16px',
                    padding: '16px',
                    marginBottom: '12px',
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'center'
                  }}>
                    <div style={{
                      width: '60px',
                      height: '60px',
                      background: 'linear-gradient(135deg, #FFE8DC 0%, #FFD4C4 100%)',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '28px'
                    }}>
                      {item.image}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ margin: '0 0 4px 0', fontSize: '15px', fontWeight: 600 }}>
                        {item.name}
                      </h4>
                      <p style={{ margin: 0, fontSize: '16px', color: '#FF6B3D', fontWeight: 700 }}>
                        ¥{item.price}
                      </p>
                    </div>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      background: '#F5F5F5',
                      borderRadius: '12px',
                      padding: '6px'
                    }}>
                      <button style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '8px',
                        border: 'none',
                        background: 'white',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold'
                      }}>-</button>
                      <span style={{ fontSize: '15px', fontWeight: 600, minWidth: '20px', textAlign: 'center' }}>
                        {item.quantity}
                      </span>
                      <button style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '8px',
                        border: 'none',
                        background: '#FF6B3D',
                        color: 'white',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold'
                      }}>+</button>
                    </div>
                  </div>
                ))}
                <div style={{
                  position: 'fixed',
                  bottom: '80px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 'calc(100% - 40px)',
                  maxWidth: '440px',
                  background: 'linear-gradient(135deg, #FF8A5B 0%, #FF6B3D 100%)',
                  padding: '20px',
                  borderRadius: '20px',
                  boxShadow: '0 -4px 24px rgba(255,107,61,0.3)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  color: 'white'
                }}>
                  <div>
                    <div style={{ fontSize: '13px', opacity: 0.9, marginBottom: '4px' }}>总计</div>
                    <div style={{ fontSize: '28px', fontWeight: 800 }}>
                      ¥{cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
                    </div>
                  </div>
                  <button style={{
                    padding: '14px 32px',
                    borderRadius: '14px',
                    border: 'none',
                    background: 'white',
                    color: '#FF6B3D',
                    fontWeight: 700,
                    fontSize: '16px',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}>
                    去结算
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* 个人中心页面 */}
        {activeTab === 'profile' && (
          <div style={{ padding: '20px', paddingBottom: '100px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
              borderRadius: '20px',
              padding: '32px 24px',
              color: 'white',
              marginBottom: '20px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <div style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '32px',
                  border: '3px solid rgba(255,255,255,0.5)'
                }}>
                  👤
                </div>
                <div>
                  <h3 style={{ margin: '0 0 6px 0', fontSize: '20px', fontWeight: 700 }}>
                    宠物主人
                  </h3>
                  <p style={{ margin: 0, fontSize: '14px', opacity: 0.9 }}>
                    VIP会员 · ID: 88888
                  </p>
                </div>
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '16px',
                paddingTop: '20px',
                borderTop: '1px solid rgba(255,255,255,0.2)'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 800, marginBottom: '4px' }}>12</div>
                  <div style={{ fontSize: '13px', opacity: 0.9 }}>优惠券</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 800, marginBottom: '4px' }}>568</div>
                  <div style={{ fontSize: '13px', opacity: 0.9 }}>积分</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 800, marginBottom: '4px' }}>¥128</div>
                  <div style={{ fontSize: '13px', opacity: 0.9 }}>余额</div>
                </div>
              </div>
            </div>

            <div style={{ background: 'white', borderRadius: '16px', padding: '8px 0' }}>
              {[
                { icon: '📦', label: '我的订单', color: '#FF6B3D' },
                { icon: '❤️', label: '我的收藏', color: '#FF4D4F' },
                { icon: '🎫', label: '优惠券', color: '#FFB800' },
                { icon: '📍', label: '地址管理', color: '#52C41A' },
                { icon: '🐕', label: '我的宠物', color: '#1890FF' },
                { icon: '⚙️', label: '设置', color: '#8C8C8C' }
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '16px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    cursor: 'pointer',
                    transition: 'background 0.2s ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#F5F5F5'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: `${item.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px'
                  }}>
                    {item.icon}
                  </div>
                  <span style={{ flex: 1, fontSize: '15px', fontWeight: 600, color: '#333' }}>
                    {item.label}
                  </span>
                  <ChevronRight size={20} color="#999" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 底部导航栏 */}
        <div style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: '480px',
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(0,0,0,0.06)',
          padding: '12px 0 20px',
          display: 'flex',
          justifyContent: 'space-around',
          zIndex: 1000,
          boxShadow: '0 -4px 24px rgba(0,0,0,0.08)'
        }}>
          {[
            { id: 'home', icon: Home, label: '首页' },
            { id: 'cart', icon: ShoppingCart, label: '购物车' },
            { id: 'profile', icon: User, label: '我的' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1,
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '6px',
                padding: '8px',
                color: activeTab === tab.id ? '#FF6B3D' : '#999',
                transition: 'all 0.3s ease',
                position: 'relative'
              }}
            >
              <div style={{
                position: 'relative',
                transform: activeTab === tab.id ? 'scale(1.1)' : 'scale(1)',
                transition: 'transform 0.3s ease'
              }}>
                <tab.icon size={24} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
                {tab.id === 'cart' && cart.length > 0 && (
                  <div style={{
                    position: 'absolute',
                    top: '-4px',
                    right: '-4px',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#FF4D4F'
                  }} />
                )}
              </div>
              <span style={{
                fontSize: '12px',
                fontWeight: activeTab === tab.id ? 700 : 500,
                transition: 'all 0.3s ease'
              }}>
                {tab.label}
              </span>
              {activeTab === tab.id && (
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '24px',
                  height: '3px',
                  borderRadius: '3px',
                  background: '#FF6B3D',
                  animation: 'scaleIn 0.3s ease'
                }} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 动画样式 */}
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scaleIn {
          from {
            transform: translateX(-50%) scaleX(0);
          }
          to {
            transform: translateX(-50%) scaleX(1);
          }
        }
        
        * {
          box-sizing: border-box;
        }
        
        div::-webkit-scrollbar {
          display: none;
        }
        
        button:active {
          transform: scale(0.95);
        }
      `}</style>
    </div>
  );
}