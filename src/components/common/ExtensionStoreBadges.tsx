import React from 'react';
import { useTranslation } from 'react-i18next';
import { Puzzle, Sparkles, ExternalLink } from 'lucide-react';
import ChromeLogo from './ChromeLogo';
import FirefoxLogo from './FirefoxLogo';

export const CHROME_WEB_STORE_URL =
    'https://chromewebstore.google.com/detail/fgf-wiki-gift-codes-compa/gdalcigjhpllfhmmkaanllongmacogjm?authuser=1&hl=fr';

export interface ChromeWebStoreBadgeProps {
    url?: string;
    className?: string;
    subtitle?: string;
    title?: string;
}

export function ChromeWebStoreBadge({
    url = CHROME_WEB_STORE_URL,
    className = '',
    subtitle,
    title,
}: ChromeWebStoreBadgeProps): React.JSX.Element {
    const { t } = useTranslation();
    const effectiveSubtitle = subtitle ?? t('gift_codes.chrome_badge_sub', 'Available in the');
    const effectiveTitle = title ?? t('gift_codes.chrome_badge_title', 'Chrome Web Store');

    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={`store-badge-btn store-badge-chrome ${className}`.trim()}
            aria-label={`${effectiveSubtitle} ${effectiveTitle}`}
        >
            <ChromeLogo size={28} className="store-badge-icon" />
            <span className="store-badge-texts">
                <span className="store-badge-sub">{effectiveSubtitle}</span>
                <span className="store-badge-title">{effectiveTitle}</span>
            </span>
            <ExternalLink size={13} className="store-badge-external-icon" aria-hidden="true" />
        </a>
    );
}

export interface FirefoxAddonBadgeProps {
    url?: string;
    onClick?: () => void;
    className?: string;
    subtitle?: string;
    title?: string;
    disabled?: boolean;
}

export function FirefoxAddonBadge({
    url,
    onClick,
    className = '',
    subtitle,
    title,
    disabled = !url,
}: FirefoxAddonBadgeProps): React.JSX.Element {
    const { t } = useTranslation();
    const isFirefoxDisabled = disabled || !url;
    const effectiveSubtitle = subtitle ?? t('gift_codes.firefox_badge_sub', 'Get the Add-on');
    const effectiveTitle = title ?? t('gift_codes.firefox_badge_title', 'Firefox Add-ons');
    const comingSoonLabel = t('gift_codes.coming_soon', 'Bientôt disponible');

    if (url && !isFirefoxDisabled) {
        return (
            <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`store-badge-btn store-badge-firefox ${className}`.trim()}
                aria-label={`${effectiveSubtitle} ${effectiveTitle}`}
            >
                <FirefoxLogo size={28} className="store-badge-icon" />
                <span className="store-badge-texts">
                    <span className="store-badge-sub">{effectiveSubtitle}</span>
                    <span className="store-badge-title">{effectiveTitle}</span>
                </span>
                <ExternalLink size={13} className="store-badge-external-icon" aria-hidden="true" />
            </a>
        );
    }

    return (
        <button
            type="button"
            disabled
            onClick={onClick}
            className={`store-badge-btn store-badge-firefox store-badge-disabled opacity-50 cursor-not-allowed pointer-events-none ${className}`.trim()}
            aria-disabled="true"
            aria-label={`${effectiveSubtitle} ${effectiveTitle} - ${comingSoonLabel}`}
        >
            <FirefoxLogo size={28} className="store-badge-icon" />
            <span className="store-badge-texts">
                <span className="store-badge-sub">{effectiveSubtitle}</span>
                <span className="store-badge-title">{effectiveTitle}</span>
            </span>
            <span className="store-badge-pill-soon">
                {comingSoonLabel}
            </span>
        </button>
    );
}

export interface ExtensionStoreBadgesProps {
    chromeUrl?: string;
    firefoxUrl?: string;
    onFirefoxClick?: () => void;
    className?: string;
}

export function ExtensionStoreBadges({
    chromeUrl = CHROME_WEB_STORE_URL,
    firefoxUrl,
    onFirefoxClick,
    className = '',
}: ExtensionStoreBadgesProps): React.JSX.Element {
    return (
        <div
            className={`extension-store-badges-group ${className}`.trim()}
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
            }}
        >
            <ChromeWebStoreBadge url={chromeUrl} />
            <FirefoxAddonBadge url={firefoxUrl} onClick={onFirefoxClick} />
        </div>
    );
}

export interface ExtensionInstallBannerProps {
    chromeUrl?: string;
    firefoxUrl?: string;
    className?: string;
}

export function ExtensionInstallBanner({
    chromeUrl = CHROME_WEB_STORE_URL,
    firefoxUrl,
    className = '',
}: ExtensionInstallBannerProps): React.JSX.Element {
    const { t } = useTranslation();

    return (
        <section
            className={`extension-install-card text-center ${className}`.trim()}
            aria-label={t('gift_codes.extension_banner_title', 'Desktop Player? Get the FGF Wiki Companion')}
        >
            <div className="extension-install-info text-center">
                <div className="extension-install-header-row">
                    <div className="extension-install-icon-wrapper" aria-hidden="true">
                        <Puzzle size={20} />
                    </div>
                    <h4 className="extension-install-title">
                        {t('gift_codes.extension_banner_title', 'Desktop Player? Get the FGF Wiki Companion')}
                    </h4>
                    <span className="extension-install-badge-tag">
                        <Sparkles size={11} aria-hidden="true" />
                        {t('gift_codes.extension_tag_official', 'Officiel')}
                    </span>
                </div>
                <p className="extension-install-desc text-center">
                    {t(
                        'gift_codes.extension_banner_desc',
                        'A lightweight Chrome & Firefox extension to copy gift codes in 1-click without switching tabs, plus live badge alerts.'
                    )}
                </p>
            </div>

            <div className="extension-install-actions">
                <ExtensionStoreBadges
                    chromeUrl={chromeUrl}
                    firefoxUrl={firefoxUrl}
                />
            </div>
        </section>
    );
}

export default ExtensionInstallBanner;
