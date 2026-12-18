import { useEffect, useMemo, useState } from 'react'
import { BellRing } from 'lucide-react'
import BulkOrderModal from './components/BulkOrderModal'
import CartBar from './components/CartBar'
import CheckoutModal from './components/CheckoutModal'
import GalleryReviewsSection from './components/GalleryReviewsSection'
import Header from './components/Header'
import Hero from './components/Hero'
import KineticMarquee from './components/KineticMarquee'
import KitchenAlertDrawer from './components/KitchenAlertDrawer'
import MenuSection from './components/MenuSection'
import SpecialsStrip from './components/SpecialsStrip'
import StorySection from './components/StorySection'
import TableQRModal from './components/TableQRModal'
import VisitFooter from './components/VisitFooter'
import { MENU_ITEMS, SEED_ORDERS } from './data/cafeData'

export default function App() {
  const [cart, setCart] = useState({})
  const [customPrices, setCustomPrices] = useState({})
  const [orders, setOrders] = useState(SEED_ORDERS)
  const [confirmedOrderId, setConfirmedOrderId] = useState(null)
  const [latestCustomerOrderId, setLatestCustomerOrderId] = useState(null)
  const [loyaltyOrdersCount, setLoyaltyOrdersCount] = useState(() => {
    const saved = localStorage.getItem('hb_loyalty_count')
    return saved ? Number(saved) : 3
  })

  const [activeTable, setActiveTable] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get('table')
  })

  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [kitchenOpen, setKitchenOpen] = useState(false)
  const [bulkOpen, setBulkOpen] = useState(false)
  const [tableQROpen, setTableQROpen] = useState(false)
  const [toastAlert, setToastAlert] = useState(null)

  useEffect(() => {
    localStorage.setItem('hb_loyalty_count', String(loyaltyOrdersCount))
  }, [loyaltyOrdersCount])

  useEffect(() => {
    if (!toastAlert) return
    const timer = setTimeout(() => setToastAlert(null), 5000)
    return () => clearTimeout(timer)
  }, [toastAlert])

  const specials = useMemo(
    () => MENU_ITEMS.filter((item) => item.isSpecial).slice(0, 4),
    []
  )

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const found = MENU_ITEMS.find((m) => m.id === id)
        if (!found) return null
        return {
          ...found,
          price: customPrices[id] ?? found.price,
          qty,
        }
      })
      .filter(Boolean)
  }, [cart, customPrices])

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  )

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  )

  const pendingAlertsCount = useMemo(
    () => orders.filter((o) => o.status !== 'Ready').length,
    [orders]
  )

  const confirmedOrder = useMemo(
    () => orders.find((o) => o.id === confirmedOrderId) || null,
    [orders, confirmedOrderId]
  )

  const latestCustomerOrder = useMemo(
    () => orders.find((o) => o.id === latestCustomerOrderId) || null,
    [orders, latestCustomerOrderId]
  )

  const handleAdd = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1,
    }))
  }

  const handleAddConfigured = (itemId, customPrice) => {
    setCustomPrices((prev) => ({
      ...prev,
      [itemId]: customPrice,
    }))
    setCart((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }))
  }

  const handleRemove = (item) => {
    setCart((prev) => {
      const nextQty = (prev[item.id] || 0) - 1
      if (nextQty <= 0) {
        const copy = { ...prev }
        delete copy[item.id]
        return copy
      }
      return { ...prev, [item.id]: nextQty }
    })
  }

  const handleAddAddon = (menuItemId) => {
    const found = MENU_ITEMS.find((m) => m.id === menuItemId)
    if (found) handleAdd(found)
  }

  const scrollToMenu = () => {
    const el = document.getElementById('menu')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const handleOrderNow = () => {
    if (cartCount > 0) {
      setConfirmedOrderId(null)
      setCheckoutOpen(true)
    } else {
      scrollToMenu()
    }
  }

  const handlePlaceOrder = (details) => {
    const nextNum = 204 + orders.length - SEED_ORDERS.length
    const newId = `HB-${nextNum}`
    const newOrder = {
      id: newId,
      customerName: details.customerName,
      phone: details.phone,
      mode: details.mode,
      schedule: details.schedule,
      tableNumber: details.tableNumber,
      address: details.address,
      paymentMethod: details.paymentMethod,
      items: cartItems.map((i) => ({ name: i.name, qty: i.qty, price: i.price })),
      total: details.total,
      status: 'New',
      placedAt: 'Just now',
    }

    setOrders((prev) => [newOrder, ...prev])
    setCart({})
    setCustomPrices({})
    setLoyaltyOrdersCount((c) => c + 1)
    setConfirmedOrderId(newId)
    setLatestCustomerOrderId(newId)
    setToastAlert({
      orderId: newId,
      customerName: details.customerName,
      schedule: details.schedule,
    })
  }

  const handleUpdateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order
      )
    )
  }

  return (
    <div
      className={`min-h-screen bg-[#120B08] text-[#FAF5EE] ${
        cartCount > 0 || latestCustomerOrder ? 'pb-24' : ''
      }`}
    >
      <Header
        cartCount={cartCount}
        pendingAlertsCount={pendingAlertsCount}
        activeTable={activeTable}
        onOrderNow={handleOrderNow}
        onOpenKitchen={() => setKitchenOpen(true)}
        onOpenTableQR={() => setTableQROpen(true)}
      />

      {/* Instant Kitchen Alert Glass Toast */}
      {toastAlert && (
        <div className="glass-panel fixed top-20 right-6 z-50 flex items-center gap-3 rounded-2xl bg-[#1E120D]/90 px-4 py-3 text-white shadow-2xl">
          <BellRing className="h-5 w-5 animate-bounce text-[#FDBA74]" />
          <div className="text-xs">
            <p className="font-bold">New Kitchen Alert: #{toastAlert.orderId}</p>
            <p className="text-white/75">
              {toastAlert.customerName} · {toastAlert.schedule}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setToastAlert(null)
              setCheckoutOpen(false)
              setKitchenOpen(true)
            }}
            className="btn-shiny ml-2 rounded-full bg-[#C45C3E] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#DF704D] cursor-pointer"
          >
            View Alert
          </button>
        </div>
      )}

      <main>
        <Hero
          onAddConfigured={handleAddConfigured}
          loyaltyOrdersCount={loyaltyOrdersCount}
        />

        <KineticMarquee />

        <SpecialsStrip
          specials={specials}
          cart={cart}
          onAdd={handleAdd}
          onRemove={handleRemove}
        />

        <MenuSection
          items={MENU_ITEMS}
          cart={cart}
          onAdd={handleAdd}
          onRemove={handleRemove}
          activeTable={activeTable}
          onOpenTableQR={() => setTableQROpen(true)}
        />

        <StorySection onOpenBulkModal={() => setBulkOpen(true)} />

        <GalleryReviewsSection />

        <VisitFooter onOpenTableQR={() => setTableQROpen(true)} />
      </main>

      <CartBar
        cartCount={cartCount}
        subtotal={subtotal}
        loyaltyOrdersCount={loyaltyOrdersCount}
        latestCustomerOrder={latestCustomerOrder}
        onOpenCheckout={() => {
          setConfirmedOrderId(null)
          setCheckoutOpen(true)
        }}
        onOpenOrderTracker={() => {
          if (latestCustomerOrder) {
            setConfirmedOrderId(latestCustomerOrder.id)
            setCheckoutOpen(true)
          }
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        subtotal={subtotal}
        activeTable={activeTable}
        loyaltyOrdersCount={loyaltyOrdersCount}
        onAdd={handleAdd}
        onRemove={handleRemove}
        onAddAddon={handleAddAddon}
        onPlaceOrder={handlePlaceOrder}
        confirmedOrder={confirmedOrder}
        onOpenKitchen={() => setKitchenOpen(true)}
      />

      <KitchenAlertDrawer
        isOpen={kitchenOpen}
        onClose={() => setKitchenOpen(false)}
        orders={orders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
      />

      <BulkOrderModal
        isOpen={bulkOpen}
        onClose={() => setBulkOpen(false)}
      />

      <TableQRModal
        isOpen={tableQROpen}
        onClose={() => setTableQROpen(false)}
        activeTable={activeTable}
        onSelectTable={setActiveTable}
      />
    </div>
  )
}
