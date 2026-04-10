"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Loader2, Package, Calendar, ChevronLeft, ArrowUpRight, RefreshCcw, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/lib/data";

interface OrderItem {
  _id: string;
  product: string | number;
  name: string;
  emoji: string;
  image?: string;
  price: number;
  quantity: number;
}

interface Order {
  _id: string;
  items: OrderItem[];
  total: number;
  status: string;
  createdAt: string;
  address: {
    full_name: string;
    city: string;
  };
}

export default function OrdersPage() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/");
      return;
    }

    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("vistara_token");
        const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
        const res = await fetch(`${API_URL}/orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        if (data.success) {
          setOrders(data.orders);
        }
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated) {
      fetchOrders();
    }
  }, [isAuthenticated, authLoading, router]);

  const formatPrice = (amount: number) => {
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 size={32} className="text-white animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-[#E5E5E5] pt-28 pb-32 font-sans selection:bg-white selection:text-black">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-14 border-b border-[#2A2A2A] pb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-[#888888] hover:text-white transition-colors mb-6 text-sm font-medium">
            <ChevronLeft size={16} /> Continue Shopping
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight text-white mb-2">Order History</h1>
              <p className="text-[#888888] text-base">Review and track your recent purchases.</p>
            </div>
            <div className="text-sm font-medium text-[#888888]">
              {orders.length} {orders.length === 1 ? "Order" : "Orders"} Total
            </div>
          </div>
        </div>

        {/* Content Section */}
        {orders.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center text-center border border-[#1A1A1A] rounded-2xl bg-[#0A0A0A]">
            <div className="w-16 h-16 bg-[#1A1A1A] rounded-full flex items-center justify-center mb-6">
              <Package size={28} className="text-[#888888]" />
            </div>
            <h2 className="text-2xl font-semibold text-white mb-3">No orders found</h2>
            <p className="text-[#888888] max-w-md mx-auto mb-8">
              Looks like you haven't placed an order yet. Browse our collections and discover something extraordinary.
            </p>
            <Link href="/" className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-12">
            {orders.map((order, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                key={order._id} 
                className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-xl overflow-hidden"
              >
                {/* Order Header / Metadata */}
                <div className="bg-[#111111] border-b border-[#1A1A1A] px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="grid grid-cols-2 md:flex md:items-center gap-6 md:gap-12 text-sm">
                    <div>
                      <p className="text-[#666666] font-medium mb-1">Date Placed</p>
                      <p className="text-white font-medium flex items-center gap-2">
                        <Calendar size={14} className="text-[#888888]" />
                        {formatDate(order.createdAt)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[#666666] font-medium mb-1">Total Amount</p>
                      <p className="text-white font-medium">{formatPrice(order.total)}</p>
                    </div>
                    <div>
                      <p className="text-[#666666] font-medium mb-1">Delivered To</p>
                      <p className="text-white font-medium">{order.address.full_name}</p>
                    </div>
                  </div>
                  <div className="text-left md:text-right pt-4 md:pt-0 border-t border-[#2A2A2A] md:border-t-0 flex flex-col items-start md:items-end">
                     <p className="text-[#666666] text-sm font-medium mb-1">Order Number</p>
                     <p className="text-white font-mono text-sm tracking-wide">#{order._id.slice(-8).toUpperCase()}</p>
                  </div>
                </div>

                {/* Status Bar */}
                <div className="px-6 py-4 border-b border-[#1A1A1A] bg-black/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-white">Status:</span>
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                      order.status.toLowerCase() === 'delivered' ? 'bg-[#052e16] text-[#4ade80]' :
                      order.status.toLowerCase() === 'processing' ? 'bg-[#1e3a8a] text-[#60a5fa]' :
                      'bg-[#422006] text-[#facc15]'
                    }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                  <button className="text-sm text-white hover:underline flex items-center gap-1 font-medium transition-all">
                    Invoice <ArrowUpRight size={14} />
                  </button>
                </div>

                {/* Items Container */}
                <div className="divide-y divide-[#1A1A1A]">
                  {order.items.map((item) => {
                    const fallbackImage = PRODUCTS.find(p => p.id === Number(item.product) || p.name === item.name)?.image;
                    const displayImage = item.image || fallbackImage;
                    
                    return (
                    <div key={item._id} className="p-6 flex flex-col sm:flex-row sm:items-center gap-6 hover:bg-[#0F0F0F] transition-colors relative group/item">
                      {/* Product Placeholder / Image */}
                      <div className="w-20 h-24 shrink-0 bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg flex items-center justify-center text-3xl overflow-hidden relative">
                        {displayImage ? (
                          <img src={displayImage} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          item.emoji
                        )}
                        <div className="absolute inset-0 bg-black/10 group-hover/item:bg-transparent transition-colors" />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <Link href="/" className="group inline-block">
                          <h3 className="text-lg font-semibold text-white group-hover:underline decoration-1 underline-offset-4 mb-2 truncate">
                            {item.name}
                          </h3>
                        </Link>
                        <div className="text-[#888888] text-sm flex items-center gap-4">
                          <span>Quantity: <strong>{item.quantity}</strong></span>
                          <span className="w-1 h-1 bg-[#444444] rounded-full" />
                          <span>{formatPrice(item.price)} each</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col items-start sm:items-end gap-3 shrink-0 mt-2 sm:mt-0">
                        <div className="text-lg font-semibold text-white mb-1">
                          {formatPrice(item.price * item.quantity)}
                        </div>
                        <div className="flex items-center gap-3">
                          <button 
                            className="p-2.5 bg-transparent border border-[#333333] text-[#888888] hover:text-[#ef4444] hover:border-[#ef4444] hover:bg-[#ef4444]/10 rounded-full transition-colors flex items-center justify-center"
                            title="Remove"
                            onClick={() => alert("Product removed from history (UI only for now)")}
                          >
                            <Trash2 size={16} />
                          </button>
                          <button 
                            onClick={() => router.push('/')}
                            className="px-6 py-2.5 bg-white text-black text-sm font-semibold rounded-full hover:bg-gray-200 transition-colors flex items-center gap-2"
                          >
                            Buy Now
                          </button>
                        </div>
                      </div>
                    </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
