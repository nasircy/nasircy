import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Search, Globe, MapPin, Server } from 'lucide-react';
import type { Language } from '../types';

interface Props {
    lang: Language;
}

interface IPData {
    ip: string;
    city?: string;
    region?: string;
    country?: string;
    org?: string;
    isp?: string;
}

export const IPLookup: React.FC<Props> = ({ lang }) => {
    const [myIPData, setMyIPData] = useState<IPData | null>(null);
    const [loadingMyIP, setLoadingMyIP] = useState(true);
    const [errorMyIP, setErrorMyIP] = useState(false);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchInput, setSearchInput] = useState('');
    const [searchResult, setSearchResult] = useState<IPData | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [searchError, setSearchError] = useState<string | null>(null);
    const [searchTarget, setSearchTarget] = useState<string>('');

    useEffect(() => {
        const fetchMyIP = async () => {
            try {
                const res = await fetch('https://ipinfo.io/json');
                const data = await res.json();
                if (data.ip) {
                    setMyIPData(data);
                } else {
                    setErrorMyIP(true);
                }
            } catch (e) {
                console.warn("ipinfo failed", e);
                setErrorMyIP(true);
            } finally {
                setLoadingMyIP(false);
            }
        };
        fetchMyIP();
    }, []);

    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
            setSearchInput('');
            setSearchResult(null);
            setSearchError(null);
        }
        return () => { document.body.style.overflow = ''; };
    }, [isModalOpen]);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        const input = searchInput.trim();
        if (!input) return;

        setIsSearching(true);
        setSearchError(null);
        setSearchResult(null);

        const isDomain = /[a-zA-Z]/.test(input);
        let targetIP = input;

        try {
            if (isDomain) {
                const dnsRes = await fetch(`https://dns.google/resolve?name=${encodeURIComponent(input)}&type=A`);
                const dnsData = await dnsRes.json();
                if (dnsData.Status === 0 && dnsData.Answer) {
                    const aRecord = dnsData.Answer.find((r: any) => r.type === 1);
                    if (aRecord) {
                        targetIP = aRecord.data;
                    } else {
                        throw new Error(lang === 'zh' ? '找不到 A 紀錄' : 'No A record found');
                    }
                } else {
                    throw new Error(lang === 'zh' ? 'DNS 解析錯誤' : 'DNS resolution error');
                }
            }

            const res = await fetch(`https://ipinfo.io/${targetIP}/json`);
            if (res.ok) {
                const data = await res.json();
                setSearchResult(data);
                setSearchTarget(isDomain ? `${input}（${data.ip}）` : input);
            } else {
                throw new Error(lang === 'zh' ? '無法取得 IP 資訊' : 'Could not retrieve IP information');
            }
        } catch (err: any) {
            setSearchError(err.message || (lang === 'zh' ? '查詢失敗' : 'Lookup failed'));
        } finally {
            setIsSearching(false);
        }
    };

    const formatISP = (org: string | undefined, isp: string | undefined) => {
        let rawIsp = org || isp || (lang === 'zh' ? '未知' : 'Unknown');
        if (rawIsp.startsWith('AS')) {
            const parts = rawIsp.split(' ');
            if (parts.length > 1 && !isNaN(Number(parts[0].substring(2)))) {
                parts.shift();
                rawIsp = parts.join(' ');
            }
        }
        return rawIsp;
    };

    const formatLocation = (data: IPData) => {
        return [data.city, data.region, data.country].filter(Boolean).join(', ') || (lang === 'zh' ? '未知' : 'Unknown');
    };

    const getFooterText = () => {
        if (loadingMyIP) return lang === 'zh' ? '正在取得連線資訊…' : 'Getting connection info…';
        if (errorMyIP || !myIPData) return lang === 'zh' ? '無法取得連線資訊' : 'Connection info unavailable';

        const isp = formatISP(myIPData.org, myIPData.isp);
        const shortIsp = isp.length > 20 ? isp.substring(0, 20) + '…' : isp;

        return `IP：${myIPData.ip}｜${shortIsp}`;
    };

    const InfoBlock = ({ data }: { data: IPData }) => (
        <div className="grid grid-cols-2 gap-3">
            <div className="bg-fcu-cream rounded-lg p-3">
                <div className="text-xs text-fcu-muted mb-1.5 flex items-center gap-1.5">
                    <MapPin size={12} className="shrink-0" />
                    {lang === 'zh' ? '位置' : 'Location'}
                </div>
                <div className="text-sm text-fcu-ink leading-relaxed truncate" title={formatLocation(data)}>
                    {formatLocation(data)}
                </div>
            </div>
            <div className="bg-fcu-cream rounded-lg p-3">
                <div className="text-xs text-fcu-muted mb-1.5 flex items-center gap-1.5">
                    <Server size={12} className="shrink-0" />
                    {lang === 'zh' ? '供應商' : 'ISP'}
                </div>
                <div className="text-sm text-fcu-ink leading-relaxed truncate" title={formatISP(data.org, data.isp)}>
                    {formatISP(data.org, data.isp)}
                </div>
            </div>
        </div>
    );

    return (
        <>
            <div
                className="text-xs text-white/70 hover:text-white transition-colors cursor-pointer mt-2 inline-flex items-center gap-1.5 font-serif tracking-wide"
                onClick={() => setIsModalOpen(true)}
            >
                <Globe size={12} className="shrink-0" />
                {getFooterText()}
            </div>

            {isModalOpen && typeof document !== 'undefined' && createPortal(
                <div
                    className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-sm flex items-center justify-center animate-in fade-in duration-300 w-screen h-[100dvh] font-serif"
                    onClick={() => setIsModalOpen(false)}
                >
                    <div
                        className="relative w-full max-w-lg bg-fcu-paper border border-fcu-line rounded-2xl shadow-2xl p-6 sm:p-8 m-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-4 right-4 text-fcu-muted hover:text-brand-600 transition-colors"
                            aria-label={lang === 'zh' ? '關閉' : 'Close'}
                        >
                            <X size={20} />
                        </button>

                        <div className="text-center mb-8">
                            <div className="w-12 h-12 bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-brand-500/15">
                                <Globe className="text-brand-600" size={22} />
                            </div>
                            <h3 className="text-2xl font-bold text-fcu-ink mb-2">
                                {lang === 'zh' ? 'IP / 網域查詢' : 'IP / Domain Lookup'}
                            </h3>
                            <p className="text-sm text-fcu-muted leading-relaxed">
                                {lang === 'zh' ? '查詢您的連線資訊，或其他 IP、網域' : 'Look up your connection or any IP / domain'}
                            </p>
                        </div>

                        {!searchResult && !isSearching && myIPData && (
                            <div className="bg-white rounded-xl p-5 mb-6 border border-fcu-line">
                                <p className="text-sm font-semibold text-brand-600 mb-4 text-center">
                                    {lang === 'zh' ? '您的連線' : 'Your Connection'}
                                </p>
                                <div className="text-center mb-4">
                                    <div className="text-2xl font-bold text-fcu-ink tracking-wide tabular-nums">
                                        {myIPData.ip}
                                    </div>
                                </div>
                                <InfoBlock data={myIPData} />
                            </div>
                        )}

                        <form onSubmit={handleSearch} className="mb-2">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={searchInput}
                                    onChange={(e) => setSearchInput(e.target.value)}
                                    placeholder={lang === 'zh' ? '輸入 IP 或網域名稱' : 'Enter IP or domain'}
                                    className="w-full bg-white border border-fcu-line rounded-xl py-3 pl-11 pr-20 text-sm text-fcu-ink placeholder:text-fcu-muted/70 focus:outline-none focus:border-brand-500/40 focus:ring-1 focus:ring-brand-500/20 transition-all tracking-wide"
                                    autoComplete="off"
                                    spellCheck={false}
                                />
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-fcu-muted" size={16} />
                                <button
                                    type="submit"
                                    disabled={isSearching || !searchInput.trim()}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-brand-500 text-white text-sm font-semibold px-3.5 py-1.5 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-600 transition-colors"
                                >
                                    {isSearching ? (lang === 'zh' ? '查詢中…' : 'Searching…') : (lang === 'zh' ? '查詢' : 'Lookup')}
                                </button>
                            </div>
                            {searchError && (
                                <p className="text-red-600 text-sm mt-3 text-center">{searchError}</p>
                            )}
                        </form>

                        {searchResult && (
                            <div className="bg-white rounded-xl p-5 border border-fcu-line animate-in fade-in slide-in-from-bottom-2 mt-4">
                                <p className="text-sm font-semibold text-brand-600 mb-4 text-center break-all leading-relaxed">
                                    {searchTarget}
                                </p>
                                <div className="text-center mb-4">
                                    <div className="text-2xl font-bold text-fcu-ink tracking-wide tabular-nums">
                                        {searchResult.ip}
                                    </div>
                                </div>
                                <InfoBlock data={searchResult} />
                            </div>
                        )}
                    </div>
                </div>,
                document.body
            )}
        </>
    );
};
