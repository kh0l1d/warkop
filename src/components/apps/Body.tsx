import { lazy, Suspense, useState } from "react";
import useCart from "../hooks/useCart";
import useSearch from "../hooks/useSearch";
import Input from "../Input";
import FilteredMenu from "../Menu/FilteredMenu";
import TotalKeranjang from "../TotalKeranjang";
import InfoPromo from "../InfoPromo";
import ErrorBoundary from "../ErrorBoundary";
import { Link, Route, Routes, useNavigate } from "react-router-dom";
import MainLayout from "../MainLayout";
import MenuDetail from "../MenuDetail";
import { useMenus } from "../hooks/useMenu";
import { useOrder } from "../hooks/useOrder";
import type { PaymentMethod } from "../api/orderApi";

const Modal = lazy(() => import("../Modal"));

const Body = () => {
  const { menus, isLoading, error, retry } = useMenus();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const {
    cart,
    toast,
    totalHarga,
    totalItem,
    handleAddToCart,
    handleRemoveFromCart,
    handleClearCart,
  } = useCart("warkop_cart", []);
  const {
    searchQuery,
    handleSearchChange,
    searchInputRef,
    filteredMenu,
    handleFocusSearch,
  } = useSearch(menus);
  const {
    customerName,
    setCustomerName,
    note,
    setNote,
    paymentMethod,
    setPaymentMethod,
    formError,
    submitError,
    isSubmitting,
    handleSubmitOrder,
  } = useOrder({
    cart,
    totalHarga,
    handleClearCart,
    setIsCheckoutOpen,
  });

  const navigate = useNavigate();

  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route
            index
            element={
              <>
                {isLoading ? (
                  <p className="py-6 text-neutral-400">Memuat daftar menu...</p>
                ) : error ? (
                  <div className="py-6 space-y-2">
                    <p className="text-red-400">{error}</p>
                    <button
                      type="button"
                      onClick={retry}
                      className="rounded-md bg-amber-500 px-3 py-1.5 text-sm font-medium text-black"
                    >
                      Coba Lagi
                    </button>
                  </div>
                ) : (
                  <>
                    <Input
                      inputRef={searchInputRef}
                      value={searchQuery}
                      onChange={handleSearchChange}
                    />

                    <button onClick={handleFocusSearch}>Fokus Cari</button>

                    <TotalKeranjang
                      totalHarga={totalHarga}
                      totalItem={totalItem}
                    />

                    <button
                      onClick={() => setIsCheckoutOpen(true)}
                      disabled={cart.length === 0}
                    >
                      Checkout
                    </button>

                    <ErrorBoundary
                      fallback={<p>Kesalahan Terjadi pada bagian ini</p>}
                    >
                      <Suspense fallback={<p>Memuat promo...</p>}>
                        <InfoPromo />
                      </Suspense>
                    </ErrorBoundary>

                    {isCheckoutOpen && (
                      <Suspense fallback={<p>Memuat modal ...</p>}>
                        <Modal
                          isOpen={isCheckoutOpen}
                          onClose={() => {
                            if (!isSubmitting) {
                              setIsCheckoutOpen(false);
                            }
                          }}
                        >
                          <form
                            onSubmit={handleSubmitOrder}
                            className="space-y-3"
                          >
                            <h3 className="text-lg font-semibold">
                              Konfirmasi Pesanan
                            </h3>
                            <p className="text-sm text-neutral-300">
                              Total Harga: Rp{" "}
                              {totalHarga.toLocaleString("id-ID")}
                            </p>

                            <ul className="space-y-1 text-sm text-neutral-200">
                              {cart.map((item) => (
                                <li
                                  key={item.id}
                                  className="flex justify-between gap-4"
                                >
                                  <span>
                                    {item.name} x {item.qty}
                                  </span>
                                  <span>
                                    Rp{" "}
                                    {(item.price * item.qty).toLocaleString(
                                      "id-ID",
                                    )}
                                  </span>
                                </li>
                              ))}
                            </ul>

                            {/* Input Nama Pemesan */}
                            <div>
                              <label className="mb-1 block text-sm text-neutral-300">
                                Nama Pemesan
                              </label>
                              <input
                                type="text"
                                value={customerName}
                                onChange={(e) =>
                                  setCustomerName(e.target.value)
                                }
                                placeholder="Masukkan nama..."
                                disabled={isSubmitting}
                                className="w-full rounded-md border border-neutral-600 bg-neutral-900 px-3 py-1.5 text-sm disabled:opacity-50"
                              />
                            </div>

                            {/* Pilihan Metode Bayar */}
                            <div>
                              <label className="mb-1 block text-sm text-neutral-300">
                                Metode Bayar
                              </label>
                              <select
                                value={paymentMethod}
                                onChange={(e) =>
                                  setPaymentMethod(
                                    e.target.value as PaymentMethod,
                                  )
                                }
                                disabled={isSubmitting}
                                className="w-full rounded-md border border-neutral-600 bg-neutral-900 px-3 py-1.5 text-sm disabled:opacity-50"
                              >
                                <option value="tunai">Tunai</option>
                                <option value="qris">QRIS</option>
                                <option value="transfer">Transfer</option>
                              </select>
                            </div>

                            {/* Input Catatan Opsional */}
                            <div>
                              <label className="mb-1 block text-sm text-neutral-300">
                                Catatan (Opsional)
                              </label>
                              <input
                                type="text"
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                                placeholder="Misal: Es sedikit"
                                disabled={isSubmitting}
                                className="w-full rounded-md border border-neutral-600 bg-neutral-900 px-3 py-1.5 text-sm disabled:opacity-50"
                              />
                            </div>

                            {/* Pesan error validasi atau error dari server */}
                            {formError && (
                              <p className="text-sm text-amber-400">
                                {formError}
                              </p>
                            )}
                            {submitError && (
                              <p className="text-sm text-red-400">
                                {submitError}
                              </p>
                            )}

                            <div className="flex justify-end gap-2 pt-2">
                              <button
                                type="button"
                                onClick={() => setIsCheckoutOpen(false)}
                                disabled={isSubmitting}
                                className="rounded-md border border-neutral-600 px-3 py-1.5 text-sm hover:bg-neutral-800 disabled:opacity-50"
                              >
                                Batal
                              </button>
                              <button
                                type="submit"
                                disabled={isSubmitting}
                                className="rounded-md bg-emerald-600 px-3 py-1.5 text-sm font-medium hover:bg-emerald-500 disabled:opacity-50"
                              >
                                {isSubmitting ? "Mengirim..." : "Konfirmasi"}
                              </button>
                            </div>
                          </form>
                        </Modal>
                      </Suspense>
                    )}

                    <p className="text-2xl text-green-400">{toast}</p>
                    <FilteredMenu
                      menus={filteredMenu}
                      searchQuery={searchQuery}
                      onAddToCart={handleAddToCart}
                      handleRemoveFromCart={handleRemoveFromCart}
                      handleClearCart={handleClearCart}
                    />
                  </>
                )}
              </>
            }
          />

          <Route
            path="checkout"
            element={
              <>
                <h2>Halaman Checkout</h2>
                <p>Total Harga: Rp {totalHarga.toLocaleString("id-ID")}</p>
                <Link to="/">← Kembali ke Menu</Link>
              </>
            }
          />

          <Route path="menu/:id" element={<MenuDetail menus={menus} />} />

          <Route
            path="sukses"
            element={
              <div className="space-y-2">
                <h2>Pesanan Dikonfirmasi!</h2>
                <p>Terima kasih sudah memesan di Warkop mang Adi.</p>
                <button
                  onClick={() => navigate("/")}
                  className="text-amber-400 underline"
                >
                  Kembali ke Menu
                </button>
              </div>
            }
          />
        </Route>

        <Route path="*" element={<p>Halaman tidak ditemukan (404)</p>} />
      </Routes>
    </>
  );
};

export default Body;
