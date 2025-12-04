import React, { useEffect, useState, useCallback } from 'react';
import {
    List,
    Card,
    Spin,
    Empty,
    Pagination,
    Input,
    Select,
    Row,
    Col,
    Button,
    Tag,
    Slider,
    Space,
    Divider,
    Typography,
    Modal, // added
    Checkbox, // added
} from 'antd';
import {
    SearchOutlined,
    FilterOutlined,
    ReloadOutlined,
    StarFilled,
    ShoppingCartOutlined,
    EyeOutlined
} from '@ant-design/icons';
import { getProductsApi } from '../util/api';
import { message } from 'antd';
import { jwtDecode } from "jwt-decode";
import { Button as CartButton } from 'anhphan-cart-library';
import { useNavigate } from 'react-router-dom';

const { Option } = Select;
const { Title, Text } = Typography;

// Categories and sort options used by the UI (were missing)
const categories = [
    { value: "Điện thoại", label: "📱 Điện thoại", color: "blue" },
    { value: "Laptop", label: "💻 Laptop", color: "green" },
    { value: "Tablet", label: "📟 Tablet", color: "orange" },
    { value: "Đồng hồ", label: "⌚ Đồng hồ", color: "purple" }
];

const sortOptions = [
    { value: "newest", label: "Mới nhất" },
    { value: "price_asc", label: "Giá: Thấp đến cao" },
    { value: "price_desc", label: "Giá: Cao đến thấp" },
    { value: "name", label: "Tên A-Z" }
];

const ProductsPage = () => {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [products, setProducts] = useState([]);
    const [error, setError] = useState(null);

    // ...existing state...
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(12);
    const [total, setTotal] = useState(0);

    // UI State
    const [keyword, setKeyword] = useState("");
    const [category, setCategory] = useState("");
    const [priceRange, setPriceRange] = useState([0, 100000000]);
    const [sortBy, setSortBy] = useState("newest");

    // Active Filters
    const [filters, setFilters] = useState({
        keyword: "",
        category: "",
        minPrice: "",
        maxPrice: ""
    });

    // --- CART STATE (new) ---
    const [cartVisible, setCartVisible] = useState(false);
    const [cartItems, setCartItems] = useState([]);

    // load cart from localStorage on mount
    useEffect(() => {
        try {
            const raw = localStorage.getItem("cart");
            if (raw) setCartItems(JSON.parse(raw));
        } catch (e) {
            console.warn("Failed load cart", e);
        }
    }, []);

    const saveCart = (items) => {
        setCartItems(items);
        try {
            localStorage.setItem("cart", JSON.stringify(items));
        } catch (e) {
            console.warn("Failed save cart", e);
        }
    };

    // --- MISSING CART HANDLERS (ADDED) ---
    const handleViewCart = () => {
        setCartVisible(true);
    };

    const handleCloseCart = () => {
        setCartVisible(false);
    };

    const handleAddToCart = (productId) => {
        try {
            const product = products.find(p => p._id === productId);
            if (!product) {
                message.error("Không tìm thấy sản phẩm để thêm");
                return;
            }

            const next = [...cartItems];
            const idx = next.findIndex(i => i._id === productId);
            if (idx > -1) {
                next[idx].quantity = (next[idx].quantity || 1) + 1;
            } else {
                next.push({
                    _id: product._id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1,
                    selected: true
                });
            }

            saveCart(next);
            message.success("Đã thêm sản phẩm vào giỏ hàng");
        } catch (err) {
            console.error(err);
            message.error("Lỗi khi thêm giỏ hàng");
        }
    };

    const handleIncrease = (itemId) => {
        const next = cartItems.map(i => i._id === itemId ? { ...i, quantity: (i.quantity || 1) + 1 } : i);
        saveCart(next);
    };

    const handleDecrease = (itemId) => {
        const next = cartItems.map(i => i._id === itemId ? { ...i, quantity: Math.max(1, (i.quantity || 1) - 1) } : i);
        saveCart(next);
    };

    const handleRemove = (itemId) => {
        const next = cartItems.filter(i => i._id !== itemId);
        saveCart(next);
    };

    const handleToggleSelect = (itemId, checked) => {
        const next = cartItems.map(i => i._id === itemId ? { ...i, selected: checked } : i);
        saveCart(next);
    };

    const handleSelectAll = (checked) => {
        const next = cartItems.map(i => ({ ...i, selected: checked }));
        saveCart(next);
    };

    const selectedItems = cartItems.filter(i => i.selected);
    const totalSelected = selectedItems.reduce((sum, it) => sum + (Number(it.price || 0) * Number(it.quantity || 1)), 0);

    const handleProceedCheckout = () => {
        if (selectedItems.length === 0) {
            message.warning("Vui lòng chọn ít nhất 1 sản phẩm để thanh toán");
            return;
        }
        message.success(`Thanh toán ${selectedItems.length} sản phẩm - Tổng ${formatPrice(totalSelected)}`);
        const remaining = cartItems.filter(i => !i.selected);
        saveCart(remaining);
        setCartVisible(false);
    };

    // Fetch Products
    const fetchProducts = useCallback(async () => {
        try {
            setLoading(true);
            const params = {
                page,
                limit: pageSize,
                ...filters
            };

            const res = await getProductsApi(params);
            if (res?.EC === 0) {
                setProducts(res.data || []);
                setTotal(res.pagination?.totalItems || 0);
            }
        } catch (err) {
            console.error(err);
            setError("Không thể lấy dữ liệu sản phẩm");
        } finally {
            setLoading(false);
        }
    }, [page, pageSize, filters]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // Handlers
    const handleSearch = () => {
        setFilters({
            keyword,
            category: "",
            minPrice: "",
            maxPrice: ""
        });
        setPage(1);
    };

    const handleFilter = () => {
        setFilters({
            keyword: "",
            category,
            minPrice: priceRange[0],
            maxPrice: priceRange[1]
        });
        setPage(1);
    };

    const handleReset = () => {
        setKeyword("");
        setCategory("");
        setPriceRange([0, 100000000]);
        setSortBy("newest");
        setFilters({
            keyword: "",
            category: "",
            minPrice: "",
            maxPrice: ""
        });
        setPage(1);
    };

    const onPageChange = (p, size) => {
        setPage(p);
        setPageSize(size);
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price);
    };

    const getCategoryColor = (categoryValue) => {
        const cat = categories.find(c => c.value === categoryValue);
        return cat ? cat.color : "default";
    };


    


    return (
        <div style={{ 
            padding: '24px', 
            background: '#f8f9fa',
            minHeight: '100vh',
            position: 'relative' // Added for positioning the View Cart button
        }}>
            {/* View Cart Button */}
            <CartButton 
                onClick={handleViewCart} 
                style={{ 
                    position: 'absolute', 
                    top: 20, 
                    right: 20, 
                    backgroundColor: '#1890ff', 
                    color: '#fff', 
                    zIndex: 1000 
                }}
            >
                View Cart ({cartItems.length})
            </CartButton>

            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
                <Title level={1} style={{ 
                    color: '#1890ff',
                    marginBottom: 8
                }}>
                    Khám Phá Sản Phẩm
                </Title>
                <Text type="secondary">
                    Tìm kiếm và khám phá những sản phẩm tuyệt vời
                </Text>
            </div>

            {/* Modern Filter Section */}
            <Card 
                style={{ 
                    marginBottom: 30,
                    borderRadius: 16,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    border: 'none'
                }}
            >
                <Row gutter={[20, 20]} align="middle">
                    {/* Search */}
                    <Col xs={24} md={8}>
                        <Input
                            placeholder="🔍 Tìm kiếm sản phẩm..."
                            allowClear
                            size="large"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            onPressEnter={handleSearch}
                            style={{ borderRadius: 8 }}
                        />
                    </Col>

                    {/* Category Filter */}
                    <Col xs={24} md={6}>
                        <Select
                            placeholder="🏷️ Tất cả danh mục"
                            size="large"
                            style={{ width: "100%" }}
                            value={category}
                            onChange={setCategory}
                            dropdownStyle={{ borderRadius: 8 }}
                        >
                            {categories.map(cat => (
                                <Option key={cat.value} value={cat.value}>
                                    <Tag color={cat.color}>{cat.label}</Tag>
                                </Option>
                            ))}
                        </Select>
                    </Col>

                    {/* Price Range */}
                    <Col xs={24} md={6}>
                        <div style={{ padding: '0 8px' }}>
                            <Text strong>Khoảng giá: </Text>
                            <Text type="secondary">
                                {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
                            </Text>
                            <Slider
                                range
                                min={0}
                                max={10000000}
                                step={100000}
                                value={priceRange}
                                onChange={setPriceRange}
                                tooltip={{ formatter: formatPrice }}
                            />
                        </div>
                    </Col>

                    {/* Sort */}
                    <Col xs={24} md={4}>
                        <Select
                            placeholder="Sắp xếp"
                            size="large"
                            style={{ width: "100%" }}
                            value={sortBy}
                            onChange={setSortBy}
                        >
                            {sortOptions.map(option => (
                                <Option key={option.value} value={option.value}>
                                    {option.label}
                                </Option>
                            ))}
                        </Select>
                    </Col>

                    {/* Action Buttons */}
                    <Col xs={24} md={12}>
                        <Space wrap size="middle">
                            <Button
                                type="primary"
                                icon={<SearchOutlined />}
                                size="large"
                                onClick={handleSearch}
                                style={{ borderRadius: 8 }}
                            >
                                Tìm kiếm
                            </Button>
                            <Button
                                icon={<FilterOutlined />}
                                size="large"
                                onClick={handleFilter}
                                style={{ borderRadius: 8 }}
                            >
                                Lọc
                            </Button>
                            <Button
                                icon={<ReloadOutlined />}
                                size="large"
                                onClick={handleReset}
                                style={{ borderRadius: 8 }}
                            >
                                Đặt lại
                            </Button>
                        </Space>
                    </Col>

                    {/* Results Count */}
                    <Col xs={24} md={12} style={{ textAlign: 'right' }}>
                        <Text type="secondary">
                            Tìm thấy <Text strong>{total}</Text> sản phẩm
                        </Text>
                    </Col>
                </Row>
            </Card>

            {/* Loading */}
            {loading && (
                <div style={{ textAlign: "center", padding: 60 }}>
                    <Spin size="large" />
                    <div style={{ marginTop: 16 }}>
                        <Text type="secondary">Đang tải sản phẩm...</Text>
                    </div>
                </div>
            )}

            {/* Products Grid */}
            {!loading && products.length === 0 ? (
                <Empty 
                    description="Không tìm thấy sản phẩm phù hợp"
                    imageStyle={{ height: 120 }}
                    style={{ margin: '60px 0' }}
                />
            ) : (
                <>
                    <List
                        grid={{
                            gutter: 24,
                            xs: 1,
                            sm: 2,
                            md: 3,
                            lg: 4,
                            xl: 4,
                            xxl: 4
                        }}
                        dataSource={products}
                        renderItem={item => (
                            <List.Item>
                                <Card
                                    hoverable
                                    style={{
                                        borderRadius: 12,
                                        overflow: 'hidden',
                                        border: 'none',
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                        transition: 'all 0.3s ease',
                                        height: '100%'
                                    }}
                                    bodyStyle={{ padding: 16 }}
                                    cover={
                                        <div style={{ position: 'relative' }}>
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                style={{
                                                    height: 300,
                                                    width: "100%",
                                                    objectFit: "contain",
                                                    transition: 'transform 0.3s ease'
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.target.style.transform = 'scale(1.05)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.target.style.transform = 'scale(1)';
                                                }}
                                            />
                                            <Tag 
                                                color={getCategoryColor(item.category)}
                                                style={{
                                                    position: 'absolute',
                                                    top: 12,
                                                    left: 12,
                                                    borderRadius: 6
                                                }}
                                            >
                                                {item.category}
                                            </Tag>
                                            {item.stock < 10 && (
                                                <Tag 
                                                    color="red"
                                                    style={{
                                                        position: 'absolute',
                                                        top: 12,
                                                        right: 12,
                                                        borderRadius: 6
                                                    }}
                                                >
                                                    Sắp hết
                                                </Tag>
                                            )}
                                        </div>
                                    }
                                    actions={[
                                        <EyeOutlined key="view" />,

                                        <div
                                            key="cart"
                                            onClick={() => handleAddToCart(item._id)}
                                            style={{ 
                                                display: "flex", 
                                                alignItems: "center", 
                                                justifyContent: "center",
                                                width: "100%", 
                                                height: "100%", 
                                                cursor: "pointer" 
                                            }}
                                        >
                                            <ShoppingCartOutlined />
                                        </div>,

                                        <StarFilled key="favorite" />
                                    ]}
                                >
                                    <div style={{ height: 120, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                        <div>
                                            <Title level={5} style={{ marginBottom: 8, lineHeight: 1.3 }}>
                                                {item.name}
                                            </Title>
                                            <Text type="secondary" style={{ fontSize: 12 }}>
                                                {item.description?.length > 80 
                                                    ? `${item.description.substring(0, 80)}...` 
                                                    : item.description
                                                }
                                            </Text>
                                        </div>
                                        
                                        <div>
                                            <Divider style={{ margin: '12px 0' }} />
                                            <Row justify="space-between" align="middle">
                                                <Col>
                                                    <Text strong style={{ color: '#ff4d4f', fontSize: 16 }}>
                                                        {formatPrice(item.price)}
                                                    </Text>
                                                </Col>
                                                <Col>
                                                    <Text type="secondary" style={{ fontSize: 12 }}>
                                                        📦 {item.stock} sp
                                                    </Text>
                                                </Col>
                                            </Row>
                                        </div>
                                    </div>
                                </Card>
                            </List.Item>
                        )}
                    />

                    {/* Pagination */}
                    <div style={{ marginTop: 40, textAlign: 'center' }}>
                        <Pagination
                            current={page}
                            pageSize={pageSize}
                            total={total}
                            showSizeChanger
                            showQuickJumper
                            showTotal={(total, range) => 
                                `Hiển thị ${range[0]}-${range[1]} của ${total} sản phẩm`
                            }
                            onChange={onPageChange}
                            style={{ 
                                padding: '20px 0',
                                display: 'inline-block'
                            }}
                            size="default"
                        />
                    </div>
                </>
            )}

            {/* Insert Cart Modal (new) */}
            <Modal
                title="Giỏ hàng của bạn"
                open={cartVisible}
                onCancel={handleCloseCart}
                footer={null}
            >
                <div style={{ marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <strong>{cartItems.length}</strong> sản phẩm trong giỏ
                    </div>
                    <div>
                        <Button size="small" onClick={() => handleSelectAll(true)} style={{ marginRight: 8 }}>Chọn tất cả</Button>
                        <Button size="small" onClick={() => handleSelectAll(false)}>Bỏ chọn</Button>
                    </div>
                </div>

                {cartItems.length === 0 ? (
                    <Empty description="Giỏ hàng trống" />
                ) : (
                    <List
                        dataSource={cartItems}
                        renderItem={item => (
                            <List.Item
                                key={item._id}
                                actions={[
                                    <Button size="small" onClick={() => handleDecrease(item._id)}>-</Button>,
                                    <div style={{ padding: '0 8px' }}>{item.quantity}</div>,
                                    <Button size="small" onClick={() => handleIncrease(item._id)}>+</Button>,
                                    <Button danger size="small" onClick={() => handleRemove(item._id)}>Xóa</Button>
                                ]}
                            >
                                <List.Item.Meta
                                    avatar={<img src={item.image} alt={item.name} style={{ width: 64, height: 64, objectFit: 'contain' }} />}
                                    title={<div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                        <Checkbox checked={item.selected} onChange={(e) => handleToggleSelect(item._id, e.target.checked)} />
                                        <span>{item.name}</span>
                                    </div>}
                                    description={<div>{formatPrice(item.price)} x {item.quantity}</div>}
                                />
                            </List.Item>
                        )}
                    />
                )}

                <Divider />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <div>Tổng (đã chọn): <strong style={{ color: '#ff4d4f' }}>{formatPrice(totalSelected)}</strong></div>
                    </div>
                    <div>
                        <Button onClick={handleCloseCart} style={{ marginRight: 8 }}>Đóng</Button>
                        <Button type="primary" onClick={handleProceedCheckout} disabled={selectedItems.length === 0}>
                            Thanh toán ({selectedItems.length})
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default ProductsPage;