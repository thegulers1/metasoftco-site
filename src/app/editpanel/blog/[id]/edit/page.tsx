"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/providers/ToastProvider";
import ImageUpload from "@/components/editpanel/ImageUpload";
import RichTextEditor from "@/components/editpanel/RichTextEditor";
import SeoPageBox from "@/components/editpanel/SeoPageBox";
import ServicePicker, { type ServiceOption } from "@/components/editpanel/ServicePicker";
import FaqListEditor, { type FaqItem } from "@/components/editpanel/FaqListEditor";

export const dynamic = 'force-dynamic';

interface BlogFormData {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    image: string | null;
    category: string;
    author: string;
    published: boolean;
    metaTitle: string;
    metaDescription: string;
    metaKeywords: string;
    ogImage: string | null;
    slug_en: string;
    title_en: string;
    excerpt_en: string;
    content_en: string;
    metaTitle_en: string;
    metaDescription_en: string;
    metaKeywords_en: string;
    serviceIds: string[];
    faq: FaqItem[];
    faq_en: FaqItem[];
}

/** Drops half-filled rows; an empty list is stored as null. */
function faqJson(items: FaqItem[]) {
    const filled = items.filter((item) => item.q.trim() && item.a.trim());
    return filled.length > 0 ? JSON.stringify(filled) : null;
}

export default function EditBlogPostPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = use(params);
    const router = useRouter();
    const { showToast } = useToast();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [activeTab, setActiveTab] = useState<"content" | "hizmetler" | "sss" | "seo">("content");
    const [allServices, setAllServices] = useState<ServiceOption[]>([]);
    // The post's live URL as last saved; null while it is a draft (drafts 404 on the site).
    const [livePath, setLivePath] = useState<string | null>(null);
    const [formData, setFormData] = useState<BlogFormData>({
        title: "",
        slug: "",
        excerpt: "",
        content: "",
        image: null,
        category: "",
        author: "",
        published: false,
        metaTitle: "",
        metaDescription: "",
        metaKeywords: "",
        ogImage: null,
        // English
        slug_en: "",
        title_en: "",
        excerpt_en: "",
        content_en: "",
        metaTitle_en: "",
        metaDescription_en: "",
        metaKeywords_en: "",
        serviceIds: [],
        faq: [],
        faq_en: [],
    });

    useEffect(() => {
        fetch("/api/services")
            .then((r) => r.json())
            .then((data) => {
                const services: ServiceOption[] = [];
                if (Array.isArray(data)) {
                    data.forEach((cat: any) => {
                        if (cat.services) {
                            cat.services.forEach((s: any) => services.push({ ...s, category: { name: cat.name, slug: cat.slug } }));
                        }
                    });
                }
                setAllServices(services);
            })
            .catch(() => {});
    }, []);

    useEffect(() => {
        async function fetchPost() {
            try {
                const res = await fetch(`/api/blog/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    setLivePath(data.published && data.slug ? `/blog/${data.slug}` : null);
                    setFormData({
                        title: data.title || "",
                        slug: data.slug || "",
                        excerpt: data.excerpt || "",
                        content: data.content || "",
                        image: data.image || null,
                        category: data.category || "",
                        author: data.author || "",
                        published: data.published || false,
                        metaTitle: data.metaTitle || "",
                        metaDescription: data.metaDescription || "",
                        metaKeywords: data.metaKeywords || "",
                        ogImage: data.ogImage || null,
                        slug_en: data.slug_en || "",
                        title_en: data.title_en || "",
                        excerpt_en: data.excerpt_en || "",
                        content_en: data.content_en || "",
                        metaTitle_en: data.metaTitle_en || "",
                        metaDescription_en: data.metaDescription_en || "",
                        metaKeywords_en: data.metaKeywords_en || "",
                        serviceIds: data.serviceIds ? JSON.parse(data.serviceIds) : [],
                        faq: data.faq ? JSON.parse(data.faq) : [],
                        faq_en: data.faq_en ? JSON.parse(data.faq_en) : [],
                    });
                } else {
                    alert("Yazı bulunamadı");
                    router.push("/editpanel/blog");
                }
            } catch (error) {
                console.error("Error fetching blog post:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchPost();
    }, [id, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        try {
            const res = await fetch(`/api/blog/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...formData,
                    serviceIds: formData.serviceIds.length > 0 ? JSON.stringify(formData.serviceIds) : null,
                    faq: faqJson(formData.faq),
                    faq_en: faqJson(formData.faq_en),
                }),
            });

            if (res.ok) {
                router.push("/editpanel/blog");
            } else {
                const errorText = await res.text();
                console.error("Failed to update blog post:", errorText);
                let message = "Yazı güncellenemedi.";
                try {
                    message = JSON.parse(errorText).error || message;
                } catch { }
                showToast(message, "error");
            }
        } catch (error) {
            console.error("Error updating blog post:", error);
            showToast("Bir hata oluştu.", "error");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="text-center py-8">Yükleniyor...</div>;
    }

    return (
        <div>
            <div className="flex items-center justify-between gap-4 mb-8">
                <h1 className="text-2xl font-bold text-black">Blog Yazısını Düzenle</h1>
                {livePath ? (
                    <a
                        href={livePath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-black/5 text-black text-sm font-medium rounded-lg hover:bg-black/10 transition"
                    >
                        Sayfayı görüntüle ↗
                    </a>
                ) : (
                    <span className="text-xs text-black/40">Taslak: yayınlanınca sayfası görüntülenebilir</span>
                )}
            </div>

            {/* Tabs */}
            <div className="mb-6 flex gap-2">
                <button
                    onClick={() => setActiveTab("content")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "content"
                        ? "bg-black text-white"
                        : "bg-black/5 text-black hover:bg-black/10"
                        }`}
                >
                    İçerik
                </button>
                <button
                    onClick={() => setActiveTab("hizmetler")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "hizmetler"
                        ? "bg-black text-white"
                        : "bg-black/5 text-black hover:bg-black/10"
                        }`}
                >
                    Önerilen Hizmetler{formData.serviceIds.length > 0 ? ` (${formData.serviceIds.length})` : ""}
                </button>
                <button
                    onClick={() => setActiveTab("sss")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "sss"
                        ? "bg-black text-white"
                        : "bg-black/5 text-black hover:bg-black/10"
                        }`}
                >
                    SSS{formData.faq.length > 0 ? ` (${formData.faq.length})` : ""}
                </button>
                <button
                    onClick={() => setActiveTab("seo")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeTab === "seo"
                        ? "bg-black text-white"
                        : "bg-black/5 text-black hover:bg-black/10"
                        }`}
                >
                    SEO
                </button>
            </div>

            <form onSubmit={handleSubmit} className="max-w-4xl bg-white rounded-2xl p-6 shadow-sm space-y-6">

                {activeTab === "content" && (
                    <>
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-black/70 mb-2">Başlık (TR)</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-black/70 mb-2">Başlık (EN)</label>
                                <input
                                    type="text"
                                    value={formData.title_en}
                                    onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                                    className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-black/70 mb-2">Slug (TR)</label>
                            <input
                                type="text"
                                required
                                value={formData.slug}
                                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-black/70 mb-2">Slug (EN)</label>
                            <input
                                type="text"
                                value={formData.slug_en}
                                onChange={(e) => setFormData({ ...formData, slug_en: e.target.value })}
                                placeholder="english-url-slug"
                                className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                            />
                            <p className="text-xs text-black/40 mt-1">URL: /en/blog/{formData.slug_en || "—"}</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-black/70 mb-2">Özet (TR)</label>
                            <textarea
                                value={formData.excerpt}
                                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                                rows={3}
                                className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-black/70 mb-2">Özet (EN)</label>
                            <textarea
                                value={formData.excerpt_en}
                                onChange={(e) => setFormData({ ...formData, excerpt_en: e.target.value })}
                                rows={3}
                                className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-black/70 mb-2">İçerik (TR)</label>
                            <RichTextEditor
                                value={formData.content}
                                onChange={(val) => setFormData(prev => ({ ...prev, content: val }))}
                                placeholder="Blog içeriği..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-black/70 mb-2">İçerik (EN)</label>
                            <RichTextEditor
                                value={formData.content_en}
                                onChange={(val) => setFormData(prev => ({ ...prev, content_en: val }))}
                                placeholder="Blog content in English..."
                            />
                        </div>

                        <ImageUpload
                            value={formData.image}
                            onChange={(url) => setFormData({ ...formData, image: url })}
                            folder="blog"
                            label="Kapak Görseli"
                        />

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-black/70 mb-2">Kategori</label>
                                <input
                                    type="text"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                                    placeholder="Teknoloji, Haberler..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-black/70 mb-2">Yazar</label>
                                <input
                                    type="text"
                                    value={formData.author}
                                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                                    className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                id="published"
                                checked={formData.published}
                                onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                                className="w-5 h-5 text-black border-2 border-black/20 rounded focus:ring-black"
                            />
                            <label htmlFor="published" className="text-sm font-medium text-black">
                                Yayına Al
                            </label>
                        </div>
                    </>
                )}

                {activeTab === "hizmetler" && (
                    <ServicePicker
                        allServices={allServices}
                        selectedIds={formData.serviceIds}
                        onChange={(ids) => setFormData({ ...formData, serviceIds: ids })}
                    />
                )}

                {activeTab === "sss" && (
                    <div className="space-y-8">
                        <p className="text-xs text-black/40">Yazının sonunda hizmet sayfalarındaki gibi açılır-kapanır gösterilir ve Google&apos;a FAQ şeması olarak gönderilir.</p>
                        <div>
                            <label className="block text-sm font-medium text-black/70 mb-2">Sıkça Sorulan Sorular (TR)</label>
                            <FaqListEditor items={formData.faq} onChange={(items) => setFormData({ ...formData, faq: items })} addLabel="+ Soru Ekle" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-black/70 mb-2">Sıkça Sorulan Sorular (EN)</label>
                            <FaqListEditor items={formData.faq_en} onChange={(items) => setFormData({ ...formData, faq_en: items })} addLabel="+ Add Question" />
                        </div>
                    </div>
                )}

                {activeTab === "seo" && (
                    <div className="space-y-6">
                        <SeoPageBox kind="blog" id={id} />
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-black/70 mb-2">Meta Başlık (TR)</label>
                                <input
                                    type="text"
                                    value={formData.metaTitle}
                                    onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                                    className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-black/70 mb-2">Meta Başlık (EN)</label>
                                <input
                                    type="text"
                                    value={formData.metaTitle_en}
                                    onChange={(e) => setFormData({ ...formData, metaTitle_en: e.target.value })}
                                    className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-black/70 mb-2">Meta Açıklama (TR)</label>
                                <textarea
                                    value={formData.metaDescription}
                                    onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                                    rows={3}
                                    className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-black/70 mb-2">Meta Açıklama (EN)</label>
                                <textarea
                                    value={formData.metaDescription_en}
                                    onChange={(e) => setFormData({ ...formData, metaDescription_en: e.target.value })}
                                    rows={3}
                                    className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-black/70 mb-2">Anahtar Kelimeler (TR)</label>
                                <input
                                    type="text"
                                    value={formData.metaKeywords}
                                    onChange={(e) => setFormData({ ...formData, metaKeywords: e.target.value })}
                                    className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-black/70 mb-2">Anahtar Kelimeler (EN)</label>
                                <input
                                    type="text"
                                    value={formData.metaKeywords_en}
                                    onChange={(e) => setFormData({ ...formData, metaKeywords_en: e.target.value })}
                                    className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-black/70 mb-2">OG Image URL</label>
                            <input
                                type="text"
                                value={formData.ogImage || ""}
                                onChange={(e) => setFormData({ ...formData, ogImage: e.target.value })}
                                className="w-full px-4 py-3 bg-[#f5f5f5] border-0 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-black"
                            />
                        </div>
                    </div>
                )}

                <div className="flex gap-4 pt-4 border-t border-black/5">
                    <button
                        type="submit"
                        disabled={saving}
                        className="px-6 py-3 bg-black text-white font-medium rounded-lg hover:bg-black/80 transition disabled:opacity-50"
                    >
                        {saving ? "Yazıyı Güncelle" : "Yazıyı Güncelle"}
                    </button>
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="px-6 py-3 bg-black/5 text-black font-medium rounded-lg hover:bg-black/10 transition"
                    >
                        İptal
                    </button>
                </div>
            </form>
        </div>
    );
}
