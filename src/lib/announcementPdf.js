import { jsPDF } from 'jspdf';

/**
 * Generates and downloads an A4 portrait PDF of the official community announcement
 * styled as a professional press release / communiqué.
 * 
 * @param {Function} t - i18next translation function
 * @param {string} [lang='en'] - current language code
 */
export function exportAnnouncementToPDF(t, lang = 'en') {
    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
    });

    const pageWidth = 210;
    const pageHeight = 297;
    const margin = 16;
    const contentWidth = pageWidth - (margin * 2);

    let y = 18;

    const checkPageBreak = (neededHeight) => {
        if (y + neededHeight > pageHeight - 20) {
            doc.addPage();
            y = 20;
            return true;
        }
        return false;
    };

    // Helper: draw text with automatic wrapping
    const drawParagraph = (text, fontSize = 9.5, color = [30, 41, 59], lineHeight = 4.8, isBold = false) => {
        doc.setFontSize(fontSize);
        doc.setTextColor(color[0], color[1], color[2]);
        doc.setFont('helvetica', isBold ? 'bold' : 'normal');

        const lines = doc.splitTextToSize(text, contentWidth);
        const blockHeight = lines.length * lineHeight;
        checkPageBreak(blockHeight + 2);

        doc.text(lines, margin, y);
        y += blockHeight;
    };

    // Helper: draw section title
    const drawSectionTitle = (num, title) => {
        checkPageBreak(12);
        y += 2;
        doc.setFontSize(11);
        doc.setTextColor(180, 83, 9); // Gold / Dark Amber
        doc.setFont('helvetica', 'bold');
        doc.text(num + '. ' + title.toUpperCase(), margin, y);
        y += 2;

        // Subtle accent underline
        doc.setDrawColor(212, 175, 55);
        doc.setLineWidth(0.4);
        doc.line(margin, y, margin + 40, y);
        y += 4;
    };

    // Helper: draw structured card
    const drawCard = (title, desc) => {
        doc.setFontSize(9);
        const titleText = title + ': ';
        doc.setFont('helvetica', 'bold');
        const descLines = doc.splitTextToSize(titleText + desc, contentWidth - 8);
        const cardHeight = Math.max(12, descLines.length * 4.4 + 6);

        checkPageBreak(cardHeight + 2);

        // Card background
        doc.setFillColor(248, 250, 252);
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.3);
        doc.roundedRect(margin, y, contentWidth, cardHeight, 2, 2, 'FD');

        // Gold left indicator bar
        doc.setFillColor(212, 175, 55);
        doc.rect(margin, y, 2, cardHeight, 'F');

        doc.setTextColor(30, 41, 59);
        doc.setFont('helvetica', 'normal');
        doc.text(descLines, margin + 5, y + 4.5);

        y += cardHeight + 2.5;
    };

    // --- 1. TOP HEADER / BRANDING ---
    // Header background bar
    doc.setFillColor(15, 23, 42); // Slate dark
    doc.rect(margin, y, contentWidth, 16, 'F');

    doc.setFontSize(13);
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.text('FGF WIKI', margin + 6, y + 7);

    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(203, 213, 225);
    doc.text('FOUNDATION: GALACTIC FRONTIER COMMUNITY ENCYCLOPEDIA', margin + 6, y + 12);

    // Right header badge
    doc.setFontSize(7);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(212, 175, 55);
    doc.text('FOR IMMEDIATE RELEASE', pageWidth - margin - 6, y + 7, { align: 'right' });
    doc.setTextColor(148, 163, 184);
    doc.setFont('helvetica', 'normal');
    doc.text('AUGUST 21, 2026 | REF: FGF-2026-08-CC', pageWidth - margin - 6, y + 12, { align: 'right' });

    y += 20;

    // Gold accent separator rule
    doc.setDrawColor(212, 175, 55);
    doc.setLineWidth(0.8);
    doc.line(margin, y, pageWidth - margin, y);
    y += 6;

    // --- 2. MAIN COMMUNIQUÉ TITLE ---
    const badgeText = t('announcement_modal.badge', 'Community announcement').toUpperCase();
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(180, 83, 9);
    doc.text('[ ' + badgeText + ' ]', margin, y);
    y += 5;

    const mainTitle = t('announcement_modal.title', 'Why FGF WIKI is leaving the official creator program — and what content creators really need');
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    const titleLines = doc.splitTextToSize(mainTitle, contentWidth);
    doc.text(titleLines, margin, y);
    y += titleLines.length * 6 + 4;

    // --- 3. EXECUTIVE SUMMARY / OPENING CALLOUT ---
    const introText = t('announcement_modal.intro_p1', 'I have officially ended my Content Creator Agreement with FunPlus for Foundation: Galactic Frontier. This is neither a rupture nor a protest: it is a considered decision, and I want to explain it to the community with complete transparency. It is also an opportunity to open an honest conversation about what content creators need to keep this game alive and thriving.');
    const introLines = doc.splitTextToSize(introText, contentWidth - 10);
    const introBoxHeight = introLines.length * 4.6 + 8;

    doc.setFillColor(254, 252, 232); // Amber tinted light box
    doc.setDrawColor(212, 175, 55);
    doc.setLineWidth(0.5);
    doc.roundedRect(margin, y, contentWidth, introBoxHeight, 2, 2, 'FD');

    // Accent line
    doc.setFillColor(212, 175, 55);
    doc.rect(margin, y, 3, introBoxHeight, 'F');

    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.text(introLines, margin + 6, y + 5.5);

    y += introBoxHeight + 5;

    // --- 4. SECTION 1 ---
    drawSectionTitle('1', t('announcement_modal.sec1_title', 'First and foremost: sincere thanks to the community team'));
    drawParagraph(t('announcement_modal.sec1_p1', 'Before anything else, I want to say it clearly: the Community Managers in charge of creators have been genuine, dedicated allies.'));
    y += 1.5;
    drawParagraph(t('announcement_modal.sec1_p2', 'They listened, they negotiated, and they did their very best to find ways to support FGF WIKI within the framework they were given. They are professionals doing their utmost with the means available to them, and I have immense respect for their daily work.'));
    y += 1.5;
    drawParagraph(t('announcement_modal.sec1_p3', 'The limits I experienced are structural, not personal. Nothing in this decision reflects on them.'), 9.5, [15, 23, 42], 4.8, true);

    y += 4;

    // --- 5. SECTION 2 ---
    drawSectionTitle('2', t('announcement_modal.sec2_title', 'The real issue: creators lack the means to support the game'));
    drawParagraph(t('announcement_modal.sec2_p1', 'Every seasoned strategy player knows it: complex games do not live on lore and trailers alone. They live on data, theorycrafting, and the precision tools built by their community.'));
    y += 1.5;
    drawParagraph(t('announcement_modal.sec2_p2', 'FGF WIKI serves 10,000 to 11,000 monthly active players and more than 40,000 page views. It complements the official experience: calculating building costs, mapping progression curves, helping players invest wisely. I build, code and maintain this platform alone - 10 to 15 hours a week on top of a full-time job - while covering 100% of the infrastructure costs out of pocket.'));
    y += 1.5;
    drawParagraph(t('announcement_modal.sec2_p3', 'In return, I never asked for money or recognition. Only basic working resources:'), 9.5, [15, 23, 42], 4.8, true);
    y += 1;

    // Bullet points
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);
    doc.setFont('helvetica', 'normal');
    const b1 = '• ' + t('announcement_modal.sec2_bullet1', 'Simple structured sheets or JSON exports for upgrade costs, research trees, timers, and multipliers.');
    const b1Lines = doc.splitTextToSize(b1, contentWidth - 6);
    checkPageBreak(b1Lines.length * 4.4);
    doc.text(b1Lines, margin + 4, y);
    y += b1Lines.length * 4.4;

    const b2 = '• ' + t('announcement_modal.sec2_bullet2', 'Standard assets that take minutes to export, but save the community hundreds of hours.');
    const b2Lines = doc.splitTextToSize(b2, contentWidth - 6);
    checkPageBreak(b2Lines.length * 4.4);
    doc.text(b2Lines, margin + 4, y);
    y += b2Lines.length * 4.4 + 1.5;

    drawParagraph(t('announcement_modal.sec2_p4', 'These requests remained unanswered. This appears to be less a matter of ill will than of means and priority simply never allocated to the creators who build tools for the player base.'), 9.5, [15, 23, 42], 4.8, true);

    y += 4;

    // --- 6. SECTION 3 ---
    drawSectionTitle('3', t('announcement_modal.sec3_title', 'A gap between the program and tool-based creators'));
    drawParagraph(t('announcement_modal.sec3_intro', 'The current creator program is designed for content formats that do not match the needs of tool builders:'));
    y += 2;

    drawCard(
        t('announcement_modal.sec3_bullet1_title', 'Playing by the rules'),
        t('announcement_modal.sec3_bullet1_desc', 'As a developer myself, I chose to never datamine, reverse-engineer, or bypass the terms of service. I took the honest path: asking for data through the official channels.')
    );
    drawCard(
        t('announcement_modal.sec3_bullet2_title', 'Program rewards vs. creator needs'),
        t('announcement_modal.sec3_bullet2_desc', 'The program rewards volume-based content with capped in-game credits. Tool builders, however, primarily need technical resources: structured data, official assets, and creator codes. None of these were made available.')
    );
    drawCard(
        t('announcement_modal.sec3_bullet3_title', 'The untapped win-win'),
        t('announcement_modal.sec3_bullet3_desc', 'Sharing non-confidential data with trusted creators would strengthen player confidence, engagement and retention. It remains an open opportunity - and one that would benefit the game itself first.')
    );

    y += 3;

    // --- 7. SECTION 4 ---
    drawSectionTitle('4', t('announcement_modal.sec4_title', 'What changes now: full independence, same commitment'));
    drawParagraph(t('announcement_modal.sec4_p1', 'A contract built on exclusivity and legal obligations only makes sense when both sides are able to support each other. Without access to the minimum technical resources, that balance no longer existed.'));
    y += 1.5;
    drawParagraph(t('announcement_modal.sec4_p2', 'FGF WIKI was built for the players, and it will stay that way.'), 10, [180, 83, 9], 5, true);
    y += 1.5;
    drawParagraph(t('announcement_modal.sec4_p3', 'Going forward, FGF WIKI regains complete operational freedom. I will continue to code, host and evolve the platform. The tools will remain free, accessible, and community-driven.'));

    y += 3;

    // Closing box with direct messages
    const cmMsg = t('announcement_modal.sec4_cm', 'To the Community Managers: thank you for your professionalism and your support.');
    const studioMsg = t('announcement_modal.sec4_studio', 'To FunPlus: the door remains open. The day the studio chooses to allocate real resources to content creators, the community will be the first to benefit.');
    const thanksMsg = t('announcement_modal.sec4_thanks', 'Thank you to everyone in the community for your continued support. This wiki is yours.');

    const closeBoxHeight = 24;
    checkPageBreak(closeBoxHeight + 4);

    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(margin, y, contentWidth, closeBoxHeight, 2, 2, 'FD');

    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(30, 41, 59);
    doc.text(cmMsg, margin + 5, y + 6);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(180, 83, 9);
    doc.text(studioMsg, margin + 5, y + 12);
    doc.setFont('helvetica', 'italic');
    doc.setTextColor(100, 116, 139);
    doc.text(thanksMsg, margin + 5, y + 18);

    // --- 8. FOOTERS & PAGINATION ON ALL PAGES ---
    // Public jsPDF API rather than reaching into `doc.internal`, which is
    // undocumented, untyped, and free to change between releases.
    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
        doc.setPage(p);

        // Footer top divider
        doc.setDrawColor(226, 232, 240);
        doc.setLineWidth(0.3);
        doc.line(margin, pageHeight - 14, pageWidth - margin, pageHeight - 14);

        doc.setFontSize(7.5);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(148, 163, 184);
        doc.text('FGF WIKI • https://fgfwiki.com • Community Announcement', margin, pageHeight - 9);
        doc.text('Page ' + p + ' of ' + totalPages, pageWidth - margin, pageHeight - 9, { align: 'right' });
    }

    // Save and download the PDF
    const filename = 'FGF_WIKI_Official_Statement_August_2026_' + lang.toUpperCase() + '.pdf';
    doc.save(filename);
}
