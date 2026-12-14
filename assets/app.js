(function () {
  // Verified standalone PDF extracts; original folder links remain on each record.
  const standalonePdfs = Object.freeze({"nara-470418251-direct-supplement-daily-point-light-youth-service-bridge-builders": "assets/documents/1992-12-19-youth-service-bridge-builders.pdf", "nara-470417446-direct-supplement-press-release-remarks-kit-bond-fundraiser-st-louis": "assets/documents/1991-11-13-bush-kit-bond-fundraiser.pdf", "nara-470417863-direct-supplement-proclamation-year-reconciliation-american-indians-non-indians": "assets/documents/1992-06-23-year-of-reconciliation.pdf", "nara-470417863-direct-supplement-proclamation-national-scleroderma-awareness-month-1992": "assets/documents/1992-06-23-scleroderma-awareness-month.pdf", "nara-470417863-direct-supplement-daily-point-light-hahnemann-homeless-clinics-volunteers": "assets/documents/1992-06-23-hahnemann-daily-point-of-light.pdf", "nara-470417863-direct-supplement-veto-message-hr-2507-nih-revitalization-amendments": "assets/documents/1992-06-23-veto-hr-2507.pdf", "nara-470417863-direct-supplement-james-mcmonagle-ohio-district-judge-nomination": "assets/documents/1992-06-23-mcmonagle-ohio.pdf", "nara-470417863-direct-supplement-katharine-armentrout-maryland-district-judge-nomination": "assets/documents/1992-06-23-armentrout-maryland.pdf", "nara-470417863-direct-supplement-message-congress-magnuson-fishery-report": "assets/documents/1992-06-23-estonia-fisheries-message.pdf", "nara-470417863-direct-supplement-remarks-transportation-secretary-card-oval-office-photo-op": "assets/documents/1992-06-23-bush-card-rail-strike.pdf", "nara-470417863-direct-supplement-remarks-national-medals-science-technology": "assets/documents/1992-06-23-national-medals-science-technology.pdf", "nara-470418251-direct-supplement-daily-point-light-comsat-jefferson-junior-high": "assets/documents/1992-12-16-comsat-education-point-of-light.pdf", "nara-470418251-direct-supplement-advisory-committee-trade-policy-negotiations-appointments-release": "assets/documents/1992-12-16-trade-advisory-reappointments.pdf", "nara-470418251-direct-supplement-ronald-reagan-presidential-medal-freedom-announcement": "assets/documents/1992-12-16-reagan-medal-announcement.pdf", "nara-470417761-direct-supplement-jay-van-andel-ambassador-commissioner-general-press-release": "assets/documents/1992-05-07-jay-van-andel-genoa.pdf", "nara-470417761-direct-supplement-william-henry-gerald-fitzgerald-ireland-nomination-press-release": "assets/documents/1992-05-07-william-fitzgerald-ireland.pdf", "nara-470417761-direct-supplement-william-t-pryce-honduras-nomination-press-release": "assets/documents/1992-05-07-william-pryce-honduras.pdf", "nara-470417761-direct-supplement-princeton-nathan-lyman-south-africa-nomination-press-release": "assets/documents/1992-05-07-princeton-lyman-south-africa.pdf", "nara-470417761-direct-supplement-david-c-fields-marshall-islands-nomination-press-release": "assets/documents/1992-05-07-david-fields-marshall-islands.pdf", "nara-470417761-direct-supplement-teresita-currie-schaffer-sri-lanka-maldives-nomination-press-release": "assets/documents/1992-05-07-teresita-schaffer-sri-lanka-maldives.pdf", "nara-470418120-direct-supplement-october-9-legislation-signed-release": "assets/documents/1992-10-09-legislation-signed.pdf", "nara-470418120-direct-supplement-willy-brandt-press-secretary-statement": "assets/documents/1992-10-09-willy-brandt-statement.pdf", "nara-470418120-direct-supplement-rocky-mountain-arsenal-refuge-signing-statement": "assets/documents/1992-10-09-rocky-mountain-wildlife-refuge.pdf", "nara-470418120-direct-supplement-white-house-200th-anniversary-proclamation": "assets/documents/1992-10-09-white-house-200th-anniversary.pdf", "nara-470418120-direct-supplement-indian-education-conference-report-transmittal": "assets/documents/1992-10-09-indian-education-transmittal.pdf", "nara-470418120-direct-supplement-national-childrens-day-1992-proclamation": "assets/documents/1992-10-09-national-childrens-day.pdf", "nara-470417741-direct-supplement-von-weizsaecker-state-dinner-toast-final-cards": "assets/documents/1992-04-29-von-weizsaecker-state-dinner-toast-cards.pdf", "nara-470417741-direct-supplement-generalized-system-preferences-proclamation": "assets/documents/1992-04-29-generalized-system-preferences.pdf", "nara-470417741-direct-supplement-benefits-costs-legislative-proposals-memo": "assets/documents/1992-04-29-benefits-costs-legislative-proposals.pdf", "nara-470417741-direct-supplement-von-weizsaecker-arrival-ceremony-press-release": "assets/documents/1992-04-29-von-weizsaecker-arrival-remarks.pdf", "nara-470417741-direct-supplement-implementing-regulatory-reforms-memo": "assets/documents/1992-04-29-implementing-regulatory-reforms.pdf", "nara-470417723-direct-supplement-departure-statement-prime-minister-cavaco-silva-cards": "assets/documents/1992-04-22-cavaco-silva-departure-statement-cards.pdf", "nara-470417723-direct-supplement-signed-legislation-greenville-humanitarian-aid-release": "assets/documents/1992-04-22-signed-legislation-greenville-humanitarian-aid.pdf", "nara-470417723-direct-supplement-nathaniel-gorton-district-judge-nomination-release": "assets/documents/1992-04-22-nathaniel-gorton-nomination.pdf", "nara-470417723-direct-supplement-arkansas-wild-scenic-rivers-act-release": "assets/documents/1992-04-22-arkansas-wild-scenic-rivers-act.pdf", "nara-470417723-direct-supplement-earth-day-statement-by-president": "assets/documents/1992-04-22-earth-day-statement.pdf", "nara-470417723-direct-supplement-cavaco-silva-departure-remarks-press-release": "assets/documents/1992-04-22-cavaco-silva-departure-remarks.pdf", "nara-470417723-direct-supplement-redskins-remarks-press-release": "assets/documents/1992-04-22-washington-football-team-remarks.pdf", "nara-470417777-direct-supplement-aylwin-arrival-ceremony-remarks-release": "assets/documents/1992-05-13-aylwin-arrival-ceremony.pdf", "nara-470417777-direct-supplement-generic-drug-approval-hr-2454-release": "assets/documents/1992-05-13-generic-drug-approval-hr-2454.pdf", "nara-470417777-direct-supplement-mental-retardation-committee-appointments-release": "assets/documents/1992-05-13-committee-appointments.pdf", "nara-470417777-direct-supplement-commemorative-coin-hr-3337-release": "assets/documents/1992-05-13-commemorative-coin-hr-3337.pdf", "nara-470417777-direct-supplement-robert-goodwin-nomination-release": "assets/documents/1992-05-12-robert-goodwin-nomination.pdf", "nara-470417777-direct-supplement-daily-point-of-light-girls-inc-st-louis-release": "assets/documents/1992-05-13-girls-inc-st-louis.pdf", "nara-470417777-direct-supplement-baltimore-dunbar-high-school-address-release": "assets/documents/1992-05-13-dunbar-high-school-address.pdf", "nara-470417793-direct-supplement-new-mexico-public-lands-wilderness-act-press-release": "assets/documents/1992-05-22-new-mexico-wilderness-release-and-fact-sheet.pdf", "nara-470417723-direct-supplement-us-japan-paper-trade-agreement-signing-remarks": "assets/documents/1992-04-23-us-japan-paper-trade-signing-remarks-cards.pdf", "nara-470418117-direct-supplement-daily-point-of-light-917-kinship-greater-minneapolis": "assets/documents/1992-10-08-point-of-light-917.pdf", "nara-470418117-direct-supplement-david-brewer-federal-agricultural-mortgage-nomination": "assets/documents/1992-10-08-david-brewer-nomination.pdf", "nara-470418117-direct-supplement-daily-point-of-light-915-gwynette-hatcher": "assets/documents/1992-10-07-point-of-light-915.pdf", "nara-470418117-direct-supplement-daily-point-of-light-916-williams-claassen": "assets/documents/1992-10-08-point-of-light-916.pdf", "nara-470418088-direct-supplement-fire-prevention-week-1992-proclamation": "assets/documents/1992-09-26-fire-prevention-week.pdf", "nara-470418088-direct-supplement-leif-erikson-day-1992-proclamation": "assets/documents/1992-09-26-leif-erikson-day.pdf", "nara-470418088-direct-supplement-child-health-day-1992-proclamation": "assets/documents/1992-09-26-child-health-day.pdf", "nara-470417658-direct-supplement-national-safe-boating-week-proclamation": "assets/documents/1992-03-20-national-safe-boating-week.pdf", "nara-470417658-direct-supplement-frank-johnson-ewing-kerr-federal-building-signing-release": "assets/documents/1992-03-20-johnson-kerr-courthouse-signings.pdf", "nara-470417658-direct-supplement-greek-independence-day-signing-release": "assets/documents/1992-03-20-greek-independence-day-signing-release.pdf", "nara-470417658-direct-supplement-dennis-jacobs-judicial-nomination-release": "assets/documents/1992-03-20-dennis-jacobs-judicial-nomination-release.pdf", "nara-470417658-direct-supplement-john-heyburn-judicial-nomination-release": "assets/documents/1992-03-20-john-heyburn-judicial-nomination-release.pdf", "nara-470417658-direct-supplement-cleroy-hansen-judicial-nomination-release": "assets/documents/1992-03-20-cleroy-hansen-judicial-nomination-release.pdf", "nara-470417658-direct-supplement-paul-shechtman-judicial-nomination-release": "assets/documents/1992-03-20-paul-shechtman-judicial-nomination-release.pdf", "nara-470417658-direct-supplement-richard-kyle-judicial-nomination-release": "assets/documents/1992-03-20-richard-kyle-judicial-nomination-release.pdf", "nara-470417658-direct-supplement-gordon-quist-judicial-nomination-release": "assets/documents/1992-03-20-gordon-quist-judicial-nomination-release.pdf", "nara-470417658-direct-supplement-michael-boudin-judicial-nomination-release": "assets/documents/1992-03-20-michael-boudin-judicial-nomination-release.pdf", "nara-470417658-direct-supplement-presidential-determination-92-19-migration-refugee-assistance": "assets/documents/1992-03-20-presidential-determination-92-19.pdf", "nara-470417658-direct-supplement-texas-major-disaster-declaration-release": "assets/documents/1992-03-20-texas-major-disaster-declaration-release.pdf", "nara-470417658-direct-supplement-daily-point-of-light-724-my-guardian-angel": "assets/documents/1992-03-20-daily-point-of-light-724-my-guardian-angel.pdf", "nara-470417658-direct-supplement-justin-wilson-judicial-nomination-release": "assets/documents/1992-03-20-justin-wilson-judicial-nomination-release.pdf", "nara-470417658-direct-supplement-hjres-446-enrollment-requirements-statement": "assets/documents/1992-03-20-hjres-446-enrollment-requirements.pdf", "nara-470417658-direct-supplement-major-administration-legislative-initiatives-fact-sheet-duplicate-copies": "assets/documents/1992-03-20-major-administration-legislative-initiatives.pdf", "nara-470417658-direct-supplement-michael-manley-private-dinner-statement": "assets/documents/1992-03-20-michael-manley-dinner-announcement.pdf", "nara-470417658-direct-supplement-tax-bill-veto-address-fact-sheet-duplicate-copies": "assets/documents/1992-03-20-tax-bill-veto-address-fact-sheet.pdf", "nara-470417658-direct-supplement-daily-point-of-light-725-love-outreach": "assets/documents/1992-03-20-love-outreach-daily-point-of-light.pdf", "nara-470417658-direct-supplement-implementing-beck-decision-fact-sheet-duplicate-copies": "assets/documents/1992-03-20-implementing-beck-decision-fact-sheet.pdf", "nara-470417658-direct-supplement-special-messages-proposed-rescissions-duplicate-copies": "assets/documents/1992-03-20-rescissions-transmittal-press-release.pdf", "nara-470417663-direct-supplement-thomas-kerester-sba-chief-counsel-nomination": "assets/documents/1992-03-23-kerester-sba-nomination.pdf", "nara-470417663-direct-supplement-nowruz-iranian-new-year-message": "assets/documents/1992-03-23-nowruz-message.pdf", "nara-470417663-direct-supplement-yeltsin-call-statement-kohl-cis": "assets/documents/1992-03-23-yeltsin-call-press-statement.pdf", "nara-470417663-direct-supplement-cancer-control-month-1992-proclamation": "assets/documents/1992-03-23-cancer-control-month-proclamation.pdf", "nara-470417663-direct-supplement-barbara-franklin-commerce-swearing-in-remarks": "assets/documents/1992-03-23-barbara-franklin-swearing-in.pdf", "nara-470417679-direct-supplement-alfred-covello-judicial-nomination-release": "assets/documents/1992-04-01-covello-judicial-nomination.pdf", "nara-470417679-direct-supplement-hungary-czechoslovakia-mfn-message-congress": "assets/documents/1992-04-01-hungary-czechoslovakia-mfn-message.pdf", "nara-470417679-direct-supplement-irene-keeley-judicial-nomination-release": "assets/documents/1992-04-01-keeley-judicial-nomination.pdf", "nara-470417679-direct-supplement-carol-jackson-judicial-nomination-release": "assets/documents/1992-04-01-jackson-judicial-nomination.pdf", "nara-470417679-direct-supplement-charles-banks-judicial-nomination-release": "assets/documents/1992-04-01-banks-judicial-nomination.pdf", "nara-470417679-direct-supplement-jerome-simandle-judicial-nomination-release": "assets/documents/1992-04-01-simandle-judicial-nomination.pdf", "nara-470417679-direct-supplement-agricultural-assistance-nis-release": "assets/documents/1992-04-01-agricultural-assistance-nis.pdf", "nara-470417679-direct-supplement-multilateral-financial-assistance-russia-release": "assets/documents/1992-04-01-multilateral-financial-assistance-russia.pdf", "nara-470417679-direct-supplement-nigeria-mutual-legal-assistance-treaty-senate-message": "assets/documents/1992-04-01-nigeria-mutual-legal-assistance-message.pdf", "nara-470417679-direct-supplement-hjres-456-signing-statement": "assets/documents/1992-04-01-hjres-456-signing-statement.pdf", "nara-470417679-direct-supplement-st-marys-interfaith-dining-room-daily-point-of-light-734": "assets/documents/1992-04-01-st-marys-daily-point-of-light-734.pdf", "nara-470417679-direct-supplement-freedom-support-act-1992-fact-sheet": "assets/documents/1992-04-01-freedom-support-act-fact-sheet.pdf", "nara-470417679-direct-supplement-congressional-leaders-former-soviet-union-briefing-points": "assets/documents/1992-04-01-bipartisan-congressional-leaders-fsu-briefing-points.pdf", "nara-470417679-direct-supplement-earth-summit-oval-office-briefing": "assets/documents/1992-04-01-earth-summit-oval-office-briefing.pdf", "nara-470417679-direct-supplement-joint-congressional-members-after-president-meeting-remarks": "assets/documents/1992-04-01-joint-congressional-members-fsu-assistance-remarks.pdf", "bush41-90666-004-yeutter-hills-trade-briefing": "assets/documents/1992-04-02-yeutter-hills-trade-briefing.pdf", "bush41-90666-004-gonzalez-departure-statement-draft-three": "assets/documents/1992-04-02-gonzalez-departure-statement-draft-three.pdf", "bush41-90666-004-calio-morrison-budget-firewalls": "assets/documents/1992-03-31-calio-morrison-budget-firewalls.pdf", "bush41-90666-004-economic-growth-meeting-hispanic-leaders": "assets/documents/1992-04-02-economic-growth-meeting-hispanic-leaders.pdf", "bush41-90666-004-bond-desert-storm-medallion-briefing": "assets/documents/1992-04-02-bond-desert-storm-medallion-briefing.pdf", "bush41-90666-004-baseball-games-attended-list": "assets/documents/1992-04-02-baseball-games-attended-list.pdf", "bush41-90666-004-hispanic-leaders-economic-growth-talking-points": "assets/documents/1992-04-02-hispanic-leaders-economic-growth-talking-points.pdf", "white-house-9253-bush-kravchuk-1992-12-24": "assets/documents/1992-12-24-bush-kravchuk-telcon-9253.pdf", "statute-107-2606-proclamation-6518": "assets/documents/1992-12-24-proclamation-6518.pdf", "ppp-1992-book2-p2275-un-recommendations": "assets/documents/1993-01-19-bush-un-recommendations-transmittal.pdf", "ppp-1992-book2-p2266-science-technology-diplomacy": "assets/documents/1993-01-19-bush-science-technology-diplomacy-transmittal.pdf", "ppp-1992-book2-p2272-occupational-safety-health": "assets/documents/1993-01-19-bush-occupational-safety-health-transmittal.pdf", "ppp-1992-book2-p2268-tajikistan-refugee-assistance": "assets/documents/1993-01-19-bush-tajikistan-refugee-assistance.pdf", "ppp-1992-book2-p2243-reagan-medal-of-freedom": "assets/documents/1993-01-13-bush-reagan-medal-of-freedom.pdf", "statute-107-2588-proclamation-6514": "assets/documents/1992-12-09-bush-religious-freedom-day-proclamation-6514.pdf", "ppp-1992-book2-p2267-yugoslavia-measures": "assets/documents/1993-01-19-bush-yugoslavia-additional-measures.pdf", "ppp-1992-book2-p2274-bulgaria-investment-treaty-transmittal": "assets/documents/1993-01-19-bush-bulgaria-investment-treaty-transmittal.pdf", "ppp-1992-book2-p2273-argentina-investment-treaty-transmittal": "assets/documents/1993-01-19-bush-argentina-investment-treaty-transmittal.pdf", "ppp-1992-book2-p2273-lithuania-fishery-agreement-transmittal": "assets/documents/1993-01-19-bush-lithuania-fishery-agreement-transmittal.pdf", "ppp-1992-book2-p2273-national-critical-technologies-panel-transmittal": "assets/documents/1993-01-19-bush-national-critical-technologies-panel-transmittal.pdf", "ppp-1992-book2-p2253-doe-annual-report-transmittal": "assets/documents/1993-01-14-bush-doe-annual-report-transmittal.pdf", "ppp-1992-book2-p2253-2-forests-for-the-future-remarks": "assets/documents/1993-01-15-bush-forests-for-the-future-remarks.pdf", "ppp-1992-book2-p2258-federal-regulatory-policy-transmittal": "assets/documents/1993-01-15-bush-federal-regulatory-policy-transmittal.pdf", "ppp-1992-book2-p2259-tourism-policy-council-report-transmittal": "assets/documents/1993-01-15-bush-tourism-policy-council-report-transmittal.pdf", "ppp-1992-book2-p2259-2-ustr-rubber-thread-imports": "assets/documents/1993-01-15-bush-ustr-rubber-thread-imports.pdf", "ppp-1992-book2-p2263-national-security-strategy-transmittal": "assets/documents/1993-01-19-bush-national-security-strategy-transmittal.pdf", "ppp-1992-book2-p2263-2-national-security-strategy-public-statement": "assets/documents/1993-01-19-bush-national-security-strategy-public-statement.pdf", "wcpd-1993-01-18-pg33-2-bush-proclamation-6524": "assets/documents/1993-01-11-bush-proclamation-martin-luther-king-holiday.pdf", "fr-1993-01-27-pg6339-acda-delegation": "assets/documents/1993-01-15-bush-acda-annual-report-delegation.pdf", "ppp-2257-science-technology-policy": "assets/documents/1993-01-15-bush-science-technology-policy-letter.pdf", "ppp-2217-budget-deferrals": "assets/documents/1992-12-30-bush-budget-deferrals-transmittal.pdf", "ppp-2217-canadian-plywood-tariff": "assets/documents/1992-12-30-bush-canadian-plywood-tariff-transmittal.pdf", "ppp-2216-fitzwater-iran-contra-investigation": "assets/documents/1992-12-30-fitzwater-iran-contra-investigation-statement.pdf", "ppp-2204-yugoslav-refugees": "assets/documents/1992-12-18-bush-assistance-to-yugoslav-refugees.pdf", "ppp-2204-republic-of-korea-elections": "assets/documents/1992-12-18-fitzwater-republic-of-korea-elections.pdf", "ppp-2213-norwegian-whaling": "assets/documents/1992-12-23-bush-norwegian-whaling-letter.pdf", "ppp-2214-griffin-recess-appointment": "assets/documents/1992-12-29-brian-griffin-recess-appointment.pdf", "ppp-2240-alaska-mineral-resources": "assets/documents/1993-01-08-bush-alaska-mineral-resources.pdf", "ppp-2241-federal-advisory-committees": "assets/documents/1993-01-11-bush-federal-advisory-committees.pdf", "ppp-2241-commodity-credit-corporation": "assets/documents/1993-01-11-bush-commodity-credit-corporation.pdf", "ppp-2241-disability-community-tribute": "assets/documents/1993-01-12-bush-disability-community-tribute.pdf", "ppp-2246-national-strategy-environment": "assets/documents/1993-01-13-bush-national-strategy-environment.pdf"});
  const folderData = window.HANG_IN_DAILY_FILES;
  const documentData = window.HANG_IN_SEEN_DOCUMENTS;
  // Corrections checked against the original folio; retain stable index IDs.
  const folioCorrections = Object.freeze({"nara-470418251-direct-supplement-daily-point-light-youth-service-bridge-builders": {"documentDate": "1992-12-18", "evidence": "The release is dated December 18, 1992, and marked embargoed until December 19. It is filed in the December 16 presidential daily folder. The complete one-page release is physical PDF page 78, including the end mark and press contact footer."}, "nara-470417863-direct-supplement-message-congress-magnuson-fishery-report": {"title": "Message to Congress transmitting the U.S.–Estonia fisheries agreement", "excerpt": "President Bush transmits the U.S.–Estonia agreement concerning fisheries off the coasts of the United States, with annex, signed in Washington on June 1, 1992. This PDF is the message only; neither the agreement nor the annex is included.", "evidence": "Verified on physical PDF page 71 of the National Archives folder scan: White House release heading, June 23, 1992 dateline, signed message to Congress and end marker.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Tuesday, June 23, 1992 [2], local ID 90691-003, physical PDF page 71, message to Congress transmitting the U.S.–Estonia fisheries agreement, National Archives Catalog NAID 470417863.", "searchTerms": ["Estonia", "Fisheries", "Magnuson Act", "International agreement"]}, "nara-470417777-direct-supplement-aylwin-arrival-ceremony-remarks-release": {"date": "1992-05-13", "documentDate": "1992-05-13", "evidence": "The White House release is dated May 13, 1992; it appears in the May 15 Presidential Daily Files folder. The standalone PDF contains the exact release, physical PDF 79–81.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, May 15, 1992 [1], local ID 90679-006, physical PDF 79–81, Press Release: Remarks by President Bush and President Aylwin of Chile at arrival ceremony; release date 1992-05-13. National Archives Catalog NAID 470417777."}, "nara-470417777-direct-supplement-generic-drug-approval-hr-2454-release": {"date": "1992-05-13", "documentDate": "1992-05-13", "evidence": "The White House release is dated May 13, 1992; it appears in the May 15 Presidential Daily Files folder. The standalone PDF contains the exact release, physical PDF 82.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, May 15, 1992 [1], local ID 90679-006, physical PDF 82, Press Release: President signs H.R. 2454 on generic drug approval; release date 1992-05-13. National Archives Catalog NAID 470417777."}, "nara-470417777-direct-supplement-mental-retardation-committee-appointments-release": {"date": "1992-05-13", "documentDate": "1992-05-13", "evidence": "The White House release is dated May 13, 1992; it appears in the May 15 Presidential Daily Files folder. The standalone PDF contains the exact release, physical PDF 83–84.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, May 15, 1992 [1], local ID 90679-006, physical PDF 83–84, Press Release: President announces appointments to the President's Committee on Mental Retardation; release date 1992-05-13. National Archives Catalog NAID 470417777."}, "nara-470417777-direct-supplement-commemorative-coin-hr-3337-release": {"date": "1992-05-13", "documentDate": "1992-05-13", "evidence": "The White House release is dated May 13, 1992; it appears in the May 15 Presidential Daily Files folder. The standalone PDF contains the exact release, physical PDF 85.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, May 15, 1992 [1], local ID 90679-006, physical PDF 85, Press Release: President signs H.R. 3337 on commemorative coin programs; release date 1992-05-13. National Archives Catalog NAID 470417777."}, "nara-470417777-direct-supplement-robert-goodwin-nomination-release": {"date": "1992-05-12", "documentDate": "1992-05-12", "evidence": "The White House release is dated May 12, 1992; it appears in the May 15 Presidential Daily Files folder. The standalone PDF contains the exact release, physical PDF 86.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, May 15, 1992 [1], local ID 90679-006, physical PDF 86, Press Release: President nominates Robert F. Goodwin as Ambassador to New Zealand and Western Samoa; release date 1992-05-12. National Archives Catalog NAID 470417777."}, "nara-470417777-direct-supplement-daily-point-of-light-girls-inc-st-louis-release": {"date": "1992-05-13", "documentDate": "1992-05-13", "evidence": "The White House release is dated May 13, 1992; it appears in the May 15 Presidential Daily Files folder. The standalone PDF contains the exact release, physical PDF 87.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, May 15, 1992 [1], local ID 90679-006, physical PDF 87, Daily Point of Light release: Girls Incorporated of St. Louis; release date 1992-05-13. National Archives Catalog NAID 470417777."}, "nara-470417777-direct-supplement-baltimore-dunbar-high-school-address-release": {"date": "1992-05-13", "documentDate": "1992-05-13", "evidence": "The White House release is dated May 13, 1992; it appears in the May 15 Presidential Daily Files folder. The standalone PDF contains the exact release, physical PDF 89–94.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, May 15, 1992 [1], local ID 90679-006, physical PDF 89–94, Press Release: Remarks by the President in address to Baltimore community at Dunbar High School; release date 1992-05-13. National Archives Catalog NAID 470417777."}, "nara-470417793-direct-supplement-new-mexico-public-lands-wilderness-act-press-release": {"evidence": "Exact scan packet: presidential transmittal release on physical PDF pp. 47–48 and separate White House fact sheet on p. 49. The draft bill and Interior report mentioned in the letter are not in this packet.", "citation": "George H. W. Bush Papers, Presidential Daily Files, May 22, 1992 [2], local ID 90682-002, physical PDF pp. 47–49; White House release and fact sheet, May 22, 1992. National Archives Catalog NAID 470417793."}, "nara-470417723-direct-supplement-us-japan-paper-trade-agreement-signing-remarks": {"date": "1992-04-23", "documentDate": "1992-04-23", "evidence": "The opening card identifies the ceremony as April 23, 1992; the cards are filed in the April 22 folder. Five numbered cards appear across three physical PDF pages and end with a closing marker. The file is the remarks cards, not the agreement or an as-delivered transcript.", "citation": "George H. W. Bush Papers, Presidential Daily Files, April 22, 1992 [2], local ID 90672-001, physical PDF pp. 114–116, signing of U.S.–Japan paper trade agreement remarks cards, dated April 23, 1992. National Archives Catalog NAID 470417723."}, "nara-470418117-direct-supplement-daily-point-of-light-917-kinship-greater-minneapolis": {"date": "1992-10-08", "documentDate": "1992-10-08", "evidence": "Complete one-page White House press release verified on physical PDF page 101 of the original NARA folder. Dated October 8 and embargoed until October 9, 1992.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Thursday, October 8, 1992, local ID 90726-002, physical PDF page 101, Daily Point of Light No. 917: Kinship of Greater Minneapolis, National Archives Catalog NAID 470418117."}, "nara-470418117-direct-supplement-david-brewer-federal-agricultural-mortgage-nomination": {"date": "1992-10-08", "documentDate": "1992-10-08", "evidence": "Complete one-page White House press release verified on physical PDF page 102 of the original NARA folder. The release announces an intended nomination, not a confirmation.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Thursday, October 8, 1992, local ID 90726-002, physical PDF page 102, Intended nomination of David M. Brewer to the Federal Agricultural Mortgage Corporation board, National Archives Catalog NAID 470418117."}, "nara-470418117-direct-supplement-daily-point-of-light-915-gwynette-hatcher": {"date": "1992-10-07", "documentDate": "1992-10-07", "evidence": "Complete one-page White House press release verified on physical PDF page 103 of the original NARA folder. Dated October 7, 1992; filed in the October 8 folder.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Thursday, October 8, 1992, local ID 90726-002, physical PDF page 103, Daily Point of Light No. 915: Gwynette Hatcher, National Archives Catalog NAID 470418117."}, "nara-470418117-direct-supplement-daily-point-of-light-916-williams-claassen": {"date": "1992-10-08", "documentDate": "1992-10-08", "evidence": "Complete one-page White House press release verified on physical PDF page 104 of the original NARA folder. Dated October 8, 1992.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Thursday, October 8, 1992, local ID 90726-002, physical PDF page 104, Daily Point of Light No. 916: Robert Williams and Dwayne Claassen, National Archives Catalog NAID 470418117."}, "nara-470418088-direct-supplement-fire-prevention-week-1992-proclamation": {"date": "1992-09-26", "documentDate": "1992-09-26", "evidence": "Complete White House press release verified on physical PDF folio(s) 85–86 of the original NARA folder. Designates October 4–10, 1992.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Saturday, September 26, 1992, local ID 90722-003, physical PDF folio(s) 85–86, Fire Prevention Week, 1992, National Archives Catalog NAID 470418088."}, "nara-470418088-direct-supplement-leif-erikson-day-1992-proclamation": {"date": "1992-09-26", "documentDate": "1992-09-26", "evidence": "Complete White House press release verified on physical PDF folio(s) 87 of the original NARA folder. Designates October 9, 1992.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Saturday, September 26, 1992, local ID 90722-003, physical PDF folio(s) 87, Leif Erikson Day, 1992, National Archives Catalog NAID 470418088."}, "nara-470418088-direct-supplement-child-health-day-1992-proclamation": {"date": "1992-09-26", "documentDate": "1992-09-26", "evidence": "Complete White House press release verified on physical PDF folio(s) 88–89 of the original NARA folder. Designates October 5, 1992.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Saturday, September 26, 1992, local ID 90722-003, physical PDF folio(s) 88–89, Child Health Day, 1992, National Archives Catalog NAID 470418088."}, "nara-470417658-direct-supplement-national-safe-boating-week-proclamation": {"date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 81–82 of the original NARA folder. Proclamation 6415 designates the week beginning June 7, 1992.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 81–82, National Safe Boating Week, 1992, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-frank-johnson-ewing-kerr-federal-building-signing-release": {"date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 90 of the original NARA folder. Announces signing of S. 1467 and S. 1889; this is the release, not the enrolled bills.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 90, White House release on signing the Frank M. Johnson Jr. and Ewing T. Kerr courthouse naming bills, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-greek-independence-day-signing-release": {"date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 107 of the original NARA folder. Announces signing of the joint resolution designating March 25, 1992; this is not the separate March 25 proclamation.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 107, White House release on signing S.J. Res. 240 for Greek Independence Day, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-dennis-jacobs-judicial-nomination-release": {"date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 80 of the original NARA folder. Announces intent to nominate Jacobs to the U.S. Court of Appeals for the Second Circuit.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 80, Intended nomination of Dennis G. Jacobs, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-john-heyburn-judicial-nomination-release": {"date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 83 of the original NARA folder. Announces intent to nominate Heyburn to the U.S. District Court for the Western District of Kentucky.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 83, Intended nomination of John G. Heyburn II, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-cleroy-hansen-judicial-nomination-release": {"date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 84 of the original NARA folder. Announces intent to nominate Hansen to the U.S. District Court for the District of New Mexico.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 84, Intended nomination of C. LeRoy Hansen, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-paul-shechtman-judicial-nomination-release": {"date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 91 of the original NARA folder. Announces intent to nominate Shechtman to the U.S. District Court for the Southern District of New York.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 91, Intended nomination of Paul L. Shechtman, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-richard-kyle-judicial-nomination-release": {"title": "Intended nomination of Richard H. Kyle", "date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 85 of the original NARA folder. Announces intent to nominate Kyle to the U.S. District Court for the District of Minnesota.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 85, Intended nomination of Richard H. Kyle, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-gordon-quist-judicial-nomination-release": {"title": "Intended nomination of Gordon J. Quist", "date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 86 of the original NARA folder. The original release styles his name Gordon J. Quist (not the existing catalog display title’s Gordon T. Quist).", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 86, Intended nomination of Gordon J. Quist, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-michael-boudin-judicial-nomination-release": {"title": "Intended nomination of Michael Boudin", "date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 87 of the original NARA folder. Announces intent to nominate Boudin to the U.S. Court of Appeals for the First Circuit.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 87, Intended nomination of Michael Boudin, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-presidential-determination-92-19-migration-refugee-assistance": {"title": "Presidential Determination No. 92-19 on migration and refugee assistance", "date": "1992-03-20", "documentDate": "1992-03-16", "evidence": "Complete White House press release verified on physical PDF folio(s) 88 of the original NARA folder. The signed memorandum is dated March 16; the press release is dated March 20.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 88, Presidential Determination No. 92-19 on migration and refugee assistance, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-texas-major-disaster-declaration-release": {"title": "Texas major disaster declaration announcement", "date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 103 of the original NARA folder. White House release on federal assistance after storms and flooding.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 103, Texas major disaster declaration announcement, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-daily-point-of-light-724-my-guardian-angel": {"title": "Daily Point of Light 724: My Guardian Angel", "date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 104 of the original NARA folder. White House recognition of the Dallas volunteer program.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 104, Daily Point of Light 724: My Guardian Angel, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-justin-wilson-judicial-nomination-release": {"title": "Intended nomination of Justin P. Wilson", "date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 105 of the original NARA folder. Announces intent to nominate Wilson to the U.S. Court of Appeals for the Sixth Circuit.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 105, Intended nomination of Justin P. Wilson, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-hjres-446-enrollment-requirements-statement": {"date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 108 of the original NARA folder. Addresses enrollment requirements for H.R. 4210, not approval of H.R. 4210 itself.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 108, Statement approving H.J. Res. 446, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-major-administration-legislative-initiatives-fact-sheet-duplicate-copies": {"date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 109–113 of the original NARA folder. One complete copy, with the inverted second leaf preserved as it appears in the archival scan.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 109–113, Major Administration Legislative Initiatives fact sheet, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-michael-manley-private-dinner-statement": {"date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 114 of the original NARA folder. A press secretary statement announcing an invitation; not a record of the dinner itself.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 114, Statement announcing an invitation to Prime Minister Michael Manley, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-tax-bill-veto-address-fact-sheet-duplicate-copies": {"date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 115–119 of the original NARA folder. One complete copy, distinct from the veto message and the address transcript; the inverted third leaf is preserved.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 115–119, President’s Address Announcing Tax Bill Veto fact sheet, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-daily-point-of-light-725-love-outreach": {"date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 89 of the original NARA folder. The release is dated March 20 and embargoed until March 21, 1992.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 89, Daily Point of Light 725: Love Outreach, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-implementing-beck-decision-fact-sheet-duplicate-copies": {"date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 106 of the original NARA folder. One complete one-page copy. This is an administrative fact sheet, not the forthcoming executive order.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 106, Implementing the Beck Decision fact sheet, National Archives Catalog NAID 470417658."}, "nara-470417658-direct-supplement-special-messages-proposed-rescissions-duplicate-copies": {"title": "White House release announcing 68 proposed rescissions in 67 messages", "date": "1992-03-20", "documentDate": "1992-03-20", "evidence": "Complete White House press release verified on physical PDF folio(s) 131 of the original NARA folder. The standalone PDF contains the one-page Press Secretary release through its printed end mark. It does not contain the separate attached budget tables or the 67 messages; see the folder for the attachment.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Friday, March 20, 1992 [3], local ID 90663-003, physical PDF folio(s) 131, White House release announcing 68 proposed rescissions in 67 messages, National Archives Catalog NAID 470417658."}, "nara-470417663-direct-supplement-thomas-kerester-sba-chief-counsel-nomination": {"title": "Announcement of intent to nominate Thomas P. Kerester at SBA", "date": "1992-03-23", "documentDate": "1992-03-23", "evidence": "Complete White House publication copy verified on physical PDF folio(s) 54 of the original NARA folder. The one-page release ends with its printed end mark. It announces the President’s intent to nominate Kerester; it is not a nomination instrument or confirmation record.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Monday, March 23, 1992 [3], local ID 90664-002, physical PDF folio(s) 54, Announcement of intent to nominate Thomas P. Kerester at SBA, National Archives Catalog NAID 470417663."}, "nara-470417663-direct-supplement-nowruz-iranian-new-year-message": {"title": "Presidential message for Nowruz, the Iranian New Year", "date": "1992-03-23", "documentDate": "1992-03-23", "evidence": "Complete White House publication copy verified on physical PDF folio(s) 56 of the original NARA folder. The one-page message carries the typed signature attribution and printed end mark. March 23 is the release date.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Monday, March 23, 1992 [3], local ID 90664-002, physical PDF folio(s) 56, Presidential message for Nowruz, the Iranian New Year, National Archives Catalog NAID 470417663."}, "nara-470417663-direct-supplement-yeltsin-call-statement-kohl-cis": {"title": "Press Secretary statement on President Bush’s call with President Yeltsin", "date": "1992-03-23", "documentDate": "1992-03-23", "evidence": "Complete White House publication copy verified on physical PDF folio(s) 59 of the original NARA folder. The one-page public statement describes the call and ends with its printed end mark. It is not a telephone conversation transcript.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Monday, March 23, 1992 [3], local ID 90664-002, physical PDF folio(s) 59, Press Secretary statement on President Bush’s call with President Yeltsin, National Archives Catalog NAID 470417663."}, "nara-470417663-direct-supplement-cancer-control-month-1992-proclamation": {"title": "Presidential proclamation for Cancer Control Month, 1992", "date": "1992-03-23", "documentDate": "1992-03-23", "evidence": "Complete White House publication copy verified on physical PDF folio(s) 60–61 of the original NARA folder. Page 1 points over to the numbered second page, which carries the President’s name and printed end mark. This is the historical White House release.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Monday, March 23, 1992 [3], local ID 90664-002, physical PDF folio(s) 60–61, Presidential proclamation for Cancer Control Month, 1992, National Archives Catalog NAID 470417663."}, "nara-470417663-direct-supplement-barbara-franklin-commerce-swearing-in-remarks": {"title": "White House transcript of Barbara Franklin’s swearing-in as Secretary of Commerce", "date": "1992-03-23", "documentDate": "1992-03-23", "evidence": "Complete White House publication copy verified on physical PDF folio(s) 62–65 of the original NARA folder. The release includes Bush’s remarks, the oath marker and Franklin’s response, through the printed END on transcript page 4.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Monday, March 23, 1992 [3], local ID 90664-002, physical PDF folio(s) 62–65, White House transcript of Barbara Franklin’s swearing-in as Secretary of Commerce, National Archives Catalog NAID 470417663."}, "nara-470417679-direct-supplement-alfred-covello-judicial-nomination-release": {"title": "Announcement of intent to nominate Alfred V. Covello", "date": "1992-04-01", "documentDate": "1992-04-01", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 67 of the original NARA folder. One-page judicial nomination announcement, not a nomination instrument or confirmation record.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 67, Announcement of intent to nominate Alfred V. Covello, National Archives Catalog NAID 470417679."}, "nara-470417679-direct-supplement-hungary-czechoslovakia-mfn-message-congress": {"title": "Message to Congress on most-favored-nation treatment for Hungary and Czechoslovakia", "date": "1992-04-01", "documentDate": "1992-03-31", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 68 of the original NARA folder. The message is dated March 31 and was publicly released April 1. It refers to a report but does not include it.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 68, Message to Congress on most-favored-nation treatment for Hungary and Czechoslovakia, National Archives Catalog NAID 470417679."}, "nara-470417679-direct-supplement-irene-keeley-judicial-nomination-release": {"title": "Announcement of intent to nominate Irene M. Keeley", "date": "1992-04-01", "documentDate": "1992-04-01", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 69 of the original NARA folder. One-page judicial nomination announcement, not a nomination instrument or confirmation record.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 69, Announcement of intent to nominate Irene M. Keeley, National Archives Catalog NAID 470417679."}, "nara-470417679-direct-supplement-carol-jackson-judicial-nomination-release": {"title": "Announcement of intent to nominate Carol E. Jackson", "date": "1992-04-01", "documentDate": "1992-04-01", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 70 of the original NARA folder. One-page judicial nomination announcement, not a nomination instrument or confirmation record.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 70, Announcement of intent to nominate Carol E. Jackson, National Archives Catalog NAID 470417679."}, "nara-470417679-direct-supplement-charles-banks-judicial-nomination-release": {"title": "Announcement of intent to nominate Charles A. Banks", "date": "1992-04-01", "documentDate": "1992-04-01", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 71 of the original NARA folder. One-page judicial nomination announcement, not a nomination instrument or confirmation record.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 71, Announcement of intent to nominate Charles A. Banks, National Archives Catalog NAID 470417679."}, "nara-470417679-direct-supplement-jerome-simandle-judicial-nomination-release": {"title": "Announcement of intent to nominate Jerome B. Simandle", "date": "1992-04-01", "documentDate": "1992-04-01", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 72 of the original NARA folder. One-page judicial nomination announcement, not a nomination instrument or confirmation record.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 72, Announcement of intent to nominate Jerome B. Simandle, National Archives Catalog NAID 470417679."}, "nara-470417679-direct-supplement-agricultural-assistance-nis-release": {"title": "White House release on agricultural assistance for the New Independent States", "date": "1992-04-01", "documentDate": "1992-04-01", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 73 of the original NARA folder. The single page covers additional agricultural export credit guarantees and ends at the printed end mark.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 73, White House release on agricultural assistance for the New Independent States, National Archives Catalog NAID 470417679."}, "nara-470417679-direct-supplement-multilateral-financial-assistance-russia-release": {"title": "White House release on the multilateral financial assistance package for Russia", "date": "1992-04-01", "documentDate": "1992-04-01", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 76–77 of the original NARA folder. The first page runs into the numbered second page, ending at the printed end mark.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 76–77, White House release on the multilateral financial assistance package for Russia, National Archives Catalog NAID 470417679."}, "nara-470417679-direct-supplement-nigeria-mutual-legal-assistance-treaty-senate-message": {"title": "Message to the Senate transmitting the U.S.–Nigeria mutual legal assistance treaty", "date": "1992-04-01", "documentDate": "1992-04-01", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 78 of the original NARA folder. This is the public transmittal message, not the treaty text or the supporting State Department report.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 78, Message to the Senate transmitting the U.S.–Nigeria mutual legal assistance treaty, National Archives Catalog NAID 470417679."}, "nara-470417679-direct-supplement-hjres-456-signing-statement": {"title": "Statement on signing H.J. Res. 456", "date": "1992-04-01", "documentDate": "1992-04-01", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 62 of the original NARA folder. The one-page presidential statement identifies the three funding purposes and ends at the printed end mark. It is not the text of the joint resolution.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 62, Statement on signing H.J. Res. 456, National Archives Catalog NAID 470417679."}, "nara-470417679-direct-supplement-st-marys-interfaith-dining-room-daily-point-of-light-734": {"title": "Daily Point of Light 734: St. Mary’s Interfaith Dining Room", "date": "1992-04-01", "documentDate": "1992-04-01", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 74 of the original NARA folder. The White House recognition of the Stockton volunteers includes the printed contact line. The statement on the following folio is a different document.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 74, Daily Point of Light 734: St. Mary’s Interfaith Dining Room, National Archives Catalog NAID 470417679."}, "nara-470417679-direct-supplement-freedom-support-act-1992-fact-sheet": {"title": "Freedom Support Act of 1992 fact sheet", "date": "1992-04-01", "documentDate": "1992-04-01", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 79–82 of the original NARA folder. The first page runs through numbered pages 2–4. The fact sheet explains the administration’s proposal rather than the final enacted statute; the neighboring press conference is separate.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 79–82, Freedom Support Act of 1992 fact sheet, National Archives Catalog NAID 470417679."}, "nara-470417679-direct-supplement-congressional-leaders-former-soviet-union-briefing-points": {"title": "Points for meeting with congressional leaders on former Soviet Union assistance", "date": "1992-04-01", "documentDate": "1992-04-01", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 4–9 of the original NARA folder. Title page followed by numbered pages 2–6. The last page closes with a request for comments and support. These are briefing points, not a transcript.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 4–9, Points for meeting with congressional leaders on former Soviet Union assistance, National Archives Catalog NAID 470417679."}, "nara-470417679-direct-supplement-earth-summit-oval-office-briefing": {"title": "Revised Earth Summit briefing for the Oval Office", "date": "1992-04-01", "documentDate": "1992-04-01", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 10 of the original NARA folder. A single revised briefing sheet from Clayton Yeutter, ending with section VI. It describes the planned update, not the actual discussion.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 10, Revised Earth Summit briefing for the Oval Office, National Archives Catalog NAID 470417679."}, "nara-470417679-direct-supplement-joint-congressional-members-after-president-meeting-remarks": {"title": "Congressional leaders’ remarks after meeting with the President on former Soviet Union assistance", "date": "1992-04-01", "documentDate": "1992-04-01", "evidence": "Complete April 1 White House publication copy verified on physical PDF folio(s) 63–66 of the original NARA folder. The White House internal transcript continues through numbered page 4 and the printed end marker at 11:11 a.m. EST. The neighboring signing statement and nomination release are separate.", "citation": "George H. W. Bush Papers, Presidential Daily Files, Wednesday, April 1, 1992 [2], local ID 90666-003, physical PDF folio(s) 63–66, Congressional leaders’ remarks after meeting with the President on former Soviet Union assistance, National Archives Catalog NAID 470417679."}});
  const supplementalScans = Object.freeze([{"id": "bush41-90666-004-yeutter-hills-trade-briefing", "folderId": "bush41-90666-004", "folderTitle": "Thursday, April 2, 1992 [1]", "folderDate": "1992-04-02", "folderLocalId": "90666-004", "folderContainerId": "90666", "catalogUrl": "https://www.bush41library.gov/digital-research-room/search?search_api_fulltext=Thursday%2C+April+2%2C+1992+%5B1%5D&f%5B0%5D=presidential_daily_type%3APresidential+Daily+Files", "pdfUrl": "https://catalog.archives.gov/medialz/presidential-libraries/bush/gb-gbpp/Pres_Daily_Files_595141/1992/41-bpr-ootp-daily_files-90666-004.pdf", "title": "Clayton Yeutter’s trade briefing for the President", "date": "1992-04-02", "seenDate": "1992-04-02", "documentDate": "1992-04-01", "year": "1992", "month": "1992-04", "pages": 2, "chapterId": "economy-contestation", "chapter": "Economy and Contestation", "themes": [{"id": "domestic-economy", "label": "Domestic Economy"}], "documentType": "Event Briefing", "documentNumber": "Folios 79–80", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "April 1 memorandum for an April 2 briefing by Ambassador Carla Hills. Sections I–VI, ending with “None required.” Covers steel, Airbus subsidies, paper, beer, machine tools, GATT and NAFTA. Not a transcript of the briefing.", "citation": "George H. W. Bush Presidential Records, Office of the President, Daily Files, Thursday, April 2, 1992 [1], OA/ID 90666, folder 90666-004, physical PDF folios 79–80, Clayton Yeutter’s trade briefing for the President. George H. W. Bush Presidential Library."}, {"id": "bush41-90666-004-gonzalez-departure-statement-draft-three", "folderId": "bush41-90666-004", "folderTitle": "Thursday, April 2, 1992 [1]", "folderDate": "1992-04-02", "folderLocalId": "90666-004", "folderContainerId": "90666", "catalogUrl": "https://www.bush41library.gov/digital-research-room/search?search_api_fulltext=Thursday%2C+April+2%2C+1992+%5B1%5D&f%5B0%5D=presidential_daily_type%3APresidential+Daily+Files", "pdfUrl": "https://catalog.archives.gov/medialz/presidential-libraries/bush/gb-gbpp/Pres_Daily_Files_595141/1992/41-bpr-ootp-daily_files-90666-004.pdf", "title": "Draft three of Bush’s departure remarks for Felipe González", "date": "1992-04-02", "seenDate": "1992-04-02", "documentDate": "1992-04-01", "year": "1992", "month": "1992-04", "pages": 3, "chapterId": "soviet-endgame", "chapter": "Soviet Endgame", "themes": [{"id": "soviet-union", "label": "Soviet Union"}], "documentType": "Speech Draft", "documentNumber": "Folios 152–154", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Draft Three is dated April 1 for the April 2 ceremony. The three-page text ends with a printed end marker. The two preceding folios are routing and cover material, not part of the draft. The delivered text is separately available in Public Papers.", "citation": "George H. W. Bush Presidential Records, Office of the President, Daily Files, Thursday, April 2, 1992 [1], OA/ID 90666, folder 90666-004, physical PDF folios 152–154, Draft three of Bush’s departure remarks for Felipe González. George H. W. Bush Presidential Library."}, {"id": "bush41-90666-004-calio-morrison-budget-firewalls", "folderId": "bush41-90666-004", "folderTitle": "Thursday, April 2, 1992 [1]", "folderDate": "1992-04-02", "folderLocalId": "90666-004", "folderContainerId": "90666", "catalogUrl": "https://www.bush41library.gov/digital-research-room/search?search_api_fulltext=Thursday%2C+April+2%2C+1992+%5B1%5D&f%5B0%5D=presidential_daily_type%3APresidential+Daily+Files", "pdfUrl": "https://catalog.archives.gov/medialz/presidential-libraries/bush/gb-gbpp/Pres_Daily_Files_595141/1992/41-bpr-ootp-daily_files-90666-004.pdf", "title": "Calio’s recommended call to Sid Morrison on budget firewalls", "date": "1992-03-31", "seenDate": "1992-04-02", "documentDate": "1992-03-31", "year": "1992", "month": "1992-03", "pages": 2, "chapterId": "economy-contestation", "chapter": "Economy and Contestation", "themes": [{"id": "domestic-economy", "label": "Domestic Economy"}], "documentType": "Telephone Call Briefing", "documentNumber": "Folios 2–3", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "March 31 call recommendation and the attached key points on H.R. 3732. Filed in the April 2 Daily Files. The briefing is not a record that the call took place.", "citation": "George H. W. Bush Presidential Records, Office of the President, Daily Files, Thursday, April 2, 1992 [1], OA/ID 90666, folder 90666-004, physical PDF folios 2–3, Calio’s recommended call to Sid Morrison on budget firewalls. George H. W. Bush Presidential Library."}, {"id": "bush41-90666-004-economic-growth-meeting-hispanic-leaders", "folderId": "bush41-90666-004", "folderTitle": "Thursday, April 2, 1992 [1]", "folderDate": "1992-04-02", "folderLocalId": "90666-004", "folderContainerId": "90666", "catalogUrl": "https://www.bush41library.gov/digital-research-room/search?search_api_fulltext=Thursday%2C+April+2%2C+1992+%5B1%5D&f%5B0%5D=presidential_daily_type%3APresidential+Daily+Files", "pdfUrl": "https://catalog.archives.gov/medialz/presidential-libraries/bush/gb-gbpp/Pres_Daily_Files_595141/1992/41-bpr-ootp-daily_files-90666-004.pdf", "title": "Economic growth meeting with Hispanic leaders: briefing and participant list", "date": "1992-04-02", "seenDate": "1992-04-02", "documentDate": "1992-04-01", "year": "1992", "month": "1992-04", "pages": 3, "chapterId": "economy-contestation", "chapter": "Economy and Contestation", "themes": [{"id": "domestic-economy", "label": "Domestic Economy"}], "documentType": "Event Briefing", "documentNumber": "Folios 82–84", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "April 1 White House briefing for the April 2 meeting, with its attached 16-person participant list. Distinct talking points that follow in the folder are not part of this extract. Not a transcript.", "citation": "George H. W. Bush Presidential Records, Office of the President, Daily Files, Thursday, April 2, 1992 [1], OA/ID 90666, folder 90666-004, physical PDF folios 82–84, Economic growth meeting with Hispanic leaders: briefing and participant list. George H. W. Bush Presidential Library."}, {"id": "bush41-90666-004-bond-desert-storm-medallion-briefing", "folderId": "bush41-90666-004", "folderTitle": "Thursday, April 2, 1992 [1]", "folderDate": "1992-04-02", "folderLocalId": "90666-004", "folderContainerId": "90666", "catalogUrl": "https://www.bush41library.gov/digital-research-room/search?search_api_fulltext=Thursday%2C+April+2%2C+1992+%5B1%5D&f%5B0%5D=presidential_daily_type%3APresidential+Daily+Files", "pdfUrl": "https://catalog.archives.gov/medialz/presidential-libraries/bush/gb-gbpp/Pres_Daily_Files_595141/1992/41-bpr-ootp-daily_files-90666-004.pdf", "title": "Congressional Hour briefing: Christopher Bond and the Desert Storm medallion", "date": "1992-04-02", "seenDate": "1992-04-02", "documentDate": "1992-04-01", "year": "1992", "month": "1992-04", "pages": 2, "chapterId": "soviet-endgame", "chapter": "Soviet Endgame", "themes": [{"id": "foreign-policy", "label": "Foreign Policy"}], "documentType": "Event Briefing", "documentNumber": "Folios 94–95", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "April 1 briefing for an April 2 ceremonial presentation by Senator Christopher Bond and Tom Purdom. Both pages are included. The document describes the local commemoration and plans for a photo opportunity, not a record confirming it took place.", "citation": "George H. W. Bush Presidential Records, Office of the President, Daily Files, Thursday, April 2, 1992 [1], OA/ID 90666, folder 90666-004, physical PDF folios 94–95, Congressional Hour briefing: Christopher Bond and the Desert Storm medallion. George H. W. Bush Presidential Library."}, {"id": "bush41-90666-004-baseball-games-attended-list", "folderId": "bush41-90666-004", "folderTitle": "Thursday, April 2, 1992 [1]", "folderDate": "1992-04-02", "folderLocalId": "90666-004", "folderContainerId": "90666", "catalogUrl": "https://www.bush41library.gov/digital-research-room/search?search_api_fulltext=Thursday%2C+April+2%2C+1992+%5B1%5D&f%5B0%5D=presidential_daily_type%3APresidential+Daily+Files", "pdfUrl": "https://catalog.archives.gov/medialz/presidential-libraries/bush/gb-gbpp/Pres_Daily_Files_595141/1992/41-bpr-ootp-daily_files-90666-004.pdf", "title": "White House list of baseball games attended by President Bush", "date": "1992-04-02", "seenDate": "1992-04-02", "documentDate": null, "year": "1992", "month": "1992-04", "pages": 1, "chapterId": "economy-contestation", "chapter": "Economy and Contestation", "themes": [{"id": "domestic-economy", "label": "Domestic Economy"}], "documentType": "Reference List", "documentNumber": "Folio 44", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Undated one-page list filed April 2. Ends with a printed end mark after a prospective April 6 Baltimore entry whose opponent field is unfinished. The printed list does not establish that Bush attended that future game.", "citation": "George H. W. Bush Presidential Records, Office of the President, Daily Files, Thursday, April 2, 1992 [1], OA/ID 90666, folder 90666-004, physical PDF folio range 44–44, White House list of baseball games attended by President Bush. George H. W. Bush Presidential Library."}, {"id": "bush41-90666-004-hispanic-leaders-economic-growth-talking-points", "folderId": "bush41-90666-004", "folderTitle": "Thursday, April 2, 1992 [1]", "folderDate": "1992-04-02", "folderLocalId": "90666-004", "folderContainerId": "90666", "catalogUrl": "https://www.bush41library.gov/digital-research-room/search?search_api_fulltext=Thursday%2C+April+2%2C+1992+%5B1%5D&f%5B0%5D=presidential_daily_type%3APresidential+Daily+Files", "pdfUrl": "https://catalog.archives.gov/medialz/presidential-libraries/bush/gb-gbpp/Pres_Daily_Files_595141/1992/41-bpr-ootp-daily_files-90666-004.pdf", "title": "Talking points for Bush’s meeting with Hispanic leaders", "date": "1992-04-02", "seenDate": "1992-04-02", "documentDate": "1992-04-02", "year": "1992", "month": "1992-04", "pages": 3, "chapterId": "economy-contestation", "chapter": "Economy and Contestation", "themes": [{"id": "domestic-economy", "label": "Domestic Economy"}], "documentType": "Talking Points", "documentNumber": "Folios 73–75", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "April 2 talking points on the administration’s economic growth program. Physical folios 73–75 contain the entire numbered five-card text. Not the briefing and attendee list at folios 82–84, not a transcript, and not the material filed after that briefing.", "citation": "George H. W. Bush Presidential Records, Office of the President, Daily Files, Thursday, April 2, 1992 [1], OA/ID 90666, folder 90666-004, physical PDF folio range 73–75, Talking points for Bush’s meeting with Hispanic leaders. George H. W. Bush Presidential Library."}, {"id": "white-house-9253-bush-kravchuk-1992-12-24", "folderId": "white-house-9253", "folderTitle": "National Security Archive: Bush–Kravchuk telcon", "folderDate": "1992-12-24", "folderLocalId": "9253", "catalogUrl": "https://nsarchive.gwu.edu/document/23655-memorandum-telephone-conversation-between-president-bush-and-president-kravchuk", "title": "Bush–Kravchuk telephone conversation on START and the NPT", "date": "1992-12-24", "seenDate": "1992-12-24", "documentDate": "1992-12-24", "year": "1992", "month": "1992-12", "pages": 2, "chapterId": "soviet-endgame", "chapter": "Soviet Endgame", "themes": [{"id": "soviet-union", "label": "Soviet Union"}], "documentType": "Memorandum of Telephone Conversation", "documentNumber": "White House 9253", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Complete two-page declassified scan through the end-of-conversation mark. From Camp David, Bush urged a public commitment to START and the NPT and early action by Ukraine’s parliament. Kravchuk raised compensation and an unresolved agreement with Russia. The memo does not establish which phone call appears in the White House photographs.", "citation": "The White House, “Telcon with President Kravchuk of Ukraine on December 24th, 1992,” memorandum of telephone conversation, Camp David, December 24, 1992, 10:58–11:10 as printed, White House no. 9253, 2 pp., declassified under E.O. 13526, reference 2009-0737-MR. Nunn–Lugar collection, National Security Archive."}, {"id": "statute-107-2606-proclamation-6518", "folderId": "statutes-at-large-107-2606", "folderTitle": "U.S. Statutes at Large: Proclamation 6518", "folderDate": "1992-12-24", "folderLocalId": "107 Stat. 2606", "catalogUrl": "https://www.govinfo.gov/content/pkg/STATUTE-107/pdf/STATUTE-107-Pg2606.pdf", "title": "Proclamation 6518: Grant of Executive Clemency", "date": "1992-12-24", "seenDate": "1992-12-24", "documentDate": "1992-12-24", "year": "1992", "month": "1992-12", "pages": 3, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential Proclamation", "documentNumber": "6518", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Official Statutes at Large printing; all three pages through Bush’s printed signature. The third folio retains the original running head for Proclamation 6519, but the separate proclamation beginning below Bush’s signature is excluded. The proclamation sets out Bush’s public explanation and grants pardons to six former officials in the Iran-Contra matter.", "citation": "George Bush, Proclamation 6518, “Grant of Executive Clemency,” December 24, 1992, 107 Stat. 2606–2608, GovInfo. Standalone PDF: first two folios unchanged; final folio cropped after Bush’s signature."}, {"id": "ppp-1992-book2-p2275-un-recommendations", "folderId": "ppp-1992-book2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-19", "folderLocalId": "Printed p. 2275", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2275", "title": "Bush transmits the report on the UN Secretary-General’s recommendations", "date": "1993-01-19", "seenDate": "1993-01-19", "documentDate": "1993-01-19", "year": "1993", "month": "1993-01", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential Letter", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Letter dated January 19; the Public Papers running head and editorial note reflect release on January 20, not a conflicting letter date. The page contains the complete transmittal letter, not Bush’s enclosed report or the UN Secretary-General’s report. This public printing is independent of the January 19 NARA daily-file scan.", "citation": "George Bush, “Letter to Congressional Leaders Transmitting the Report on the Recommendations of the United Nations Secretary-General,” January 19, 1993 (released January 20), Public Papers of the Presidents: George Bush, 1992–1993, Book II, p. 2275, GovInfo. Official document PDF, one page."}, {"id": "ppp-1992-book2-p2266-science-technology-diplomacy", "folderId": "ppp-1992-book2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-19", "folderLocalId": "Printed pp. 2266–2267", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2266", "title": "Letter to Congressional Leaders Transmitting the Report on Science, Technology, and American Diplomacy", "date": "1993-01-19", "seenDate": "1993-01-19", "documentDate": "1993-01-19", "year": "1993", "month": "1993-01", "pages": 2, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential Letter", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Transmits the fiscal year 1992 report and describes international science and technology cooperation, including environmental diplomacy. The standalone PDF contains the letter and the publisher’s note, not the enclosed report. The unrelated letter starting on p. 2267 is omitted.", "citation": "George Bush, “Letter to Congressional Leaders Transmitting the Report on Science, Technology, and American Diplomacy,” January 19, 1993, Public Papers of the Presidents: George Bush, 1992–1993, Book II, pp. 2266–2267, GovInfo. Standalone extract from the official printing."}, {"id": "ppp-1992-book2-p2272-occupational-safety-health", "folderId": "ppp-1992-book2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-19", "folderLocalId": "Printed p. 2272", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2272", "title": "Letter to Congressional Leaders Transmitting Reports on Occupational Safety and Health", "date": "1993-01-19", "seenDate": "1993-01-19", "documentDate": "1993-01-19", "year": "1993", "month": "1993-01", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential Letter", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Letter dated January 19 and released January 20. This is the complete transmittal letter and publisher’s note, not the three reports. Unrelated preceding text on the same folio is omitted.", "citation": "George Bush, “Letter to Congressional Leaders Transmitting Reports on Occupational Safety and Health,” January 19, 1993, Public Papers of the Presidents: George Bush, 1992–1993, Book II, p. 2272, GovInfo. Standalone extract from the official printing."}, {"id": "ppp-1992-book2-p2268-tajikistan-refugee-assistance", "folderId": "ppp-1992-book2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-19", "folderLocalId": "Printed p. 2268", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2268", "title": "Presidential Determination No. 93–14: Memorandum on Assistance to Refugees of Tajikistan", "date": "1993-01-19", "seenDate": "1993-01-19", "documentDate": "1993-01-19", "year": "1993", "month": "1993-01", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential Determination", "documentNumber": "93-14", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Authorizes up to $5 million from the U.S. Emergency Refugee and Migration Assistance Fund. Signed January 19, filed January 26, and separately printed in the Federal Register January 27. This extract preserves the entire memorandum and filing line, but omits the preceding, unrelated letter.", "citation": "George Bush, “Presidential Determination No. 93–14: Memorandum on Assistance to Refugees of Tajikistan,” January 19, 1993, Public Papers of the Presidents: George Bush, 1992–1993, Book II, p. 2268; separately published at 58 Fed. Reg. 6341 (January 27, 1993). Standalone extract from the Public Papers printing."}, {"id": "ppp-1992-book2-p2243-reagan-medal-of-freedom", "folderId": "ppp-1992-book2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-13", "folderLocalId": "Printed pp. 2243–2244", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2243", "title": "Remarks on Presenting the Presidential Medal of Freedom to President Ronald Reagan", "date": "1993-01-13", "seenDate": "1993-01-13", "documentDate": "1993-01-13", "year": "1993", "month": "1993-01", "pages": 2, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential Remarks", "documentNumber": null, "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Bush presented his predecessor with the Presidential Medal of Freedom with distinction and credited Reagan with helping bring the Cold War to an end. The extract preserves the speech and publisher’s note; the unrelated remarks on the two shared pages are omitted.", "citation": "George Bush, “Remarks on Presenting the Presidential Medal of Freedom to President Ronald Reagan,” East Room, White House, January 13, 1993, Public Papers of the Presidents: George Bush, 1992–1993, Book II, pp. 2243–2244, GovInfo. Standalone extract from the official printing."}, {"id": "statute-107-2588-proclamation-6514", "folderId": "statutes-at-large-107-2588", "folderTitle": "U.S. Statutes at Large: Proclamation 6514", "folderDate": "1992-12-09", "folderLocalId": "107 Stat. 2588–2589", "catalogUrl": "https://www.govinfo.gov/content/pkg/STATUTE-107/pdf/STATUTE-107-Pg2588.pdf", "title": "Proclamation 6514: Religious Freedom Day, 1993", "date": "1992-12-09", "seenDate": "1992-12-09", "documentDate": "1992-12-09", "year": "1992", "month": "1992-12", "pages": 2, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential Proclamation", "documentNumber": "6514", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Bush signed on December 9, 1992, designating January 16, 1993, as Religious Freedom Day. The extract preserves the complete proclamation and printed signature. Page 2589 retains the original running head for the next proclamation but omits the separate tariff proclamation below.", "citation": "George Bush, Proclamation 6514, “Religious Freedom Day, 1993,” December 9, 1992, 107 Stat. 2588–2589; separately published at 57 Fed. Reg. 58697–58698 (December 11, 1992). Standalone extract from the Statutes at Large printing, GovInfo."}, {"id": "ppp-1992-book2-p2267-yugoslavia-measures", "folderId": "ppp-1992-book2-p2267", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-19", "folderLocalId": "Printed pp. 2267–2268", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2267", "title": "Bush reports additional Yugoslavia sanctions to congressional leaders", "date": "1993-01-19", "seenDate": "1993-01-19", "documentDate": "1993-01-19", "year": "1993", "month": "1993-01", "pages": 2, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Letter to Congressional Leaders", "documentNumber": "", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "The January 19 letter reports Bush’s January 15 decision to tighten economic sanctions on Serbia and Montenegro in response to UN Security Council Resolution 787. The extract preserves the full letter, printed signature, and publication note, but not adjacent documents.", "citation": "George Bush, “Letter to Congressional Leaders on Additional Measures With Respect to the Federal Republic of Yugoslavia (Serbia and Montenegro),” January 19, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–1993, Book II, pp. 2267–2268. GovInfo."}, {"id": "ppp-1992-book2-p2274-bulgaria-investment-treaty-transmittal", "folderId": "ppp-1992-book2-p2274", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-19", "folderLocalId": "Printed p. 2274", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2274", "title": "Bush transmits the Bulgaria–United States investment treaty to the Senate", "date": "1993-01-19", "seenDate": "1993-01-19", "documentDate": "1993-01-19", "year": "1993", "month": "1993-01", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Message to the Senate", "documentNumber": "", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Message dated January 19 and released January 20. The standalone PDF preserves the complete presidential transmittal and release note, not the treaty, its protocol, or the neighboring Argentina transmittal.", "citation": "George Bush, “Message to the Senate Transmitting the Bulgaria-United States Investment Treaty,” January 19, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–1993, Book II, p. 2274. GovInfo."}, {"id": "ppp-1992-book2-p2273-argentina-investment-treaty-transmittal", "folderId": "ppp-1992-book2-p2273", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-19", "folderLocalId": "Printed pp. 2273–2274", "catalogUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/html/PPP-1992-book2-doc-pg2273-3.htm", "title": "Bush transmits the Argentina–United States investment treaty to the Senate", "date": "1993-01-19", "seenDate": "1993-01-19", "documentDate": "1993-01-19", "year": "1993", "month": "1993-01", "pages": 2, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Message to the Senate", "documentNumber": "", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Message dated January 19 and released January 20. The standalone PDF preserves the complete presidential transmittal and release note, not the underlying treaty, protocol, amendment, or neighboring transmittals.", "citation": "George Bush, “Message to the Senate Transmitting the Argentina-United States Investment Treaty,” January 19, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–1993, Book II, pp. 2273–2274. GovInfo."}, {"id": "ppp-1992-book2-p2273-lithuania-fishery-agreement-transmittal", "folderId": "ppp-1992-book2-p2273-2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-19", "folderLocalId": "Printed p. 2273", "catalogUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/html/PPP-1992-book2-doc-pg2273-2.htm", "title": "Bush transmits the Lithuania–United States fishery agreement to congressional leaders", "date": "1993-01-19", "seenDate": "1993-01-19", "documentDate": "1993-01-19", "year": "1993", "month": "1993-01", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Letter to congressional leaders", "documentNumber": "", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Dated January 19 and released January 20. The PDF retains the complete letter and release note, not the fishery agreement or annex.", "citation": "George Bush, “Letter to Congressional Leaders Transmitting the Lithuania-United States Fishery Agreement,” January 19, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–1993, Book II, p. 2273. GovInfo."}, {"id": "ppp-1992-book2-p2273-national-critical-technologies-panel-transmittal", "folderId": "ppp-1992-book2-p2273", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-19", "folderLocalId": "Printed p. 2273", "catalogUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/html/PPP-1992-book2-doc-pg2273.htm", "title": "Bush transmits the National Critical Technologies Panel’s second report to congressional leaders", "date": "1993-01-19", "seenDate": "1993-01-19", "documentDate": "1993-01-19", "year": "1993", "month": "1993-01", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Letter to congressional leaders", "documentNumber": "", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Dated January 19 and released January 20. The PDF contains the transmittal letter and release note, not the panel report.", "citation": "George Bush, “Letter to Congressional Leaders Transmitting the Report of the National Critical Technologies Panel,” January 19, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–1993, Book II, p. 2273. GovInfo."}, {"id": "ppp-1992-book2-p2253-doe-annual-report-transmittal", "folderId": "ppp-1992-book2-p2253", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-14", "folderLocalId": "Printed p. 2253", "catalogUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/html/PPP-1992-book2-doc-pg2253.htm", "title": "Bush transmits the Department of Energy’s 1991 annual report", "date": "1993-01-14", "seenDate": "1993-01-14", "documentDate": "1993-01-14", "year": "1993", "month": "1993-01", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Letter to congressional leaders", "documentNumber": "", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "The PDF contains the transmittal and note on recipients, not the annual report.", "citation": "George Bush, “Letter to Congressional Leaders Transmitting the Report of the Department of Energy,” January 14, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–1993, Book II, p. 2253. GovInfo."}, {"id": "ppp-1992-book2-p2253-2-forests-for-the-future-remarks", "folderId": "ppp-1992-book2-p2253-2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-15", "folderLocalId": "Printed pp. 2253–2254", "catalogUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/html/PPP-1992-book2-doc-pg2253-2.htm", "title": "Bush speaks on the Forests for the Future Initiative", "date": "1993-01-15", "seenDate": "1993-01-15", "documentDate": "1993-01-15", "year": "1993", "month": "1993-01", "pages": 2, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Public remarks", "documentNumber": "", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Remarks in the Roosevelt Room at 10:34 a.m.; includes the published location note.", "citation": "George Bush, “Remarks on the Forests for the Future Initiative,” January 15, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–1993, Book II, pp. 2253–2254. GovInfo."}, {"id": "ppp-1992-book2-p2258-federal-regulatory-policy-transmittal", "folderId": "ppp-1992-book2-p2258", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-15", "folderLocalId": "Printed pp. 2258–2259", "catalogUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/html/PPP-1992-book2-doc-pg2258.htm", "title": "Bush transmits his administration’s report on federal regulatory policy", "date": "1993-01-15", "seenDate": "1993-01-15", "documentDate": "1993-01-15", "year": "1993", "month": "1993-01", "pages": 2, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Letter to congressional leaders", "documentNumber": "", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "The transmittal and recipient note, not the underlying regulatory program.", "citation": "George Bush, “Letter to Congressional Leaders Transmitting a Report on Federal Regulatory Policy,” January 15, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–1993, Book II, pp. 2258–2259. GovInfo."}, {"id": "ppp-1992-book2-p2259-tourism-policy-council-report-transmittal", "folderId": "ppp-1992-book2-p2259", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-15", "folderLocalId": "Printed p. 2259", "catalogUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/html/PPP-1992-book2-doc-pg2259.htm", "title": "Bush transmits the Tourism Policy Council’s annual report", "date": "1993-01-15", "seenDate": "1993-01-15", "documentDate": "1993-01-15", "year": "1993", "month": "1993-01", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Letter to congressional leaders", "documentNumber": "", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "The transmittal and recipient note for the fiscal 1991–1992 report, not the report itself.", "citation": "George Bush, “Letter to Congressional Leaders Transmitting the Report of the Tourism Policy Council,” January 15, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–1993, Book II, p. 2259. GovInfo."}, {"id": "ppp-1992-book2-p2259-2-ustr-rubber-thread-imports", "folderId": "ppp-1992-book2-p2259-2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-15", "folderLocalId": "Printed p. 2259", "catalogUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/html/PPP-1992-book2-doc-pg2259-2.htm", "title": "Bush writes to Carla Hills on rubber thread imports", "date": "1993-01-15", "seenDate": "1993-01-15", "documentDate": "1993-01-15", "year": "1993", "month": "1993-01", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Letter to U.S. Trade Representative", "documentNumber": "", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "The letter to Carla Hills and the published note, not the underlying ITC report or Federal Register notice.", "citation": "George Bush, “Letter to the United States Trade Representative on Rubber Thread Imports,” January 15, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–1993, Book II, p. 2259. GovInfo."}, {"id": "ppp-1992-book2-p2263-national-security-strategy-transmittal", "folderId": "ppp-1992-book2-p2263", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-19", "folderLocalId": "Printed p. 2263", "catalogUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/html/PPP-1992-book2-doc-pg2263.htm", "title": "Bush transmits the annual National Security Strategy", "date": "1993-01-19", "seenDate": "1993-01-19", "documentDate": "1993-01-19", "year": "1993", "month": "1993-01", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Letter to congressional leaders", "documentNumber": "", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "The signed transmittal letter and printed recipient note, not the annual report or the separate public statement.", "citation": "George Bush, “Letter to Congressional Leaders Transmitting the Report on the National Security Strategy,” January 19, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–1993, Book II, p. 2263. GovInfo."}, {"id": "ppp-1992-book2-p2263-2-national-security-strategy-public-statement", "folderId": "ppp-1992-book2-p2263-2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–1993, Book II", "folderDate": "1993-01-19", "folderLocalId": "Printed pp. 2263–2264", "catalogUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/html/PPP-1992-book2-doc-pg2263-2.htm", "title": "Bush explains his final National Security Strategy", "date": "1993-01-19", "seenDate": "1993-01-19", "documentDate": "1993-01-19", "year": "1993", "month": "1993-01", "pages": 2, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential public statement", "documentNumber": "", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Bush’s public explanation of the report, not the separate transmittal letter or the report itself.", "citation": "George Bush, “Statement on the National Security Strategy Report,” January 19, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–1993, Book II, pp. 2263–2264. GovInfo."}, {"id": "wcpd-1993-01-18-pg33-2-bush-proclamation-6524", "folderId": "wcpd-1993-01-18-pg33-2", "folderTitle": "Weekly Compilation of Presidential Documents, vol. 29, no. 2", "folderDate": "1993-01-18", "folderLocalId": "Printed pp. 33–34", "catalogUrl": "https://www.govinfo.gov/content/pkg/WCPD-1993-01-18/html/WCPD-1993-01-18-Pg33-2.htm", "title": "Bush proclaims the 1993 Martin Luther King Jr. federal holiday", "date": "1993-01-11", "seenDate": "1993-01-11", "documentDate": "1993-01-11", "year": "1993", "month": "1993-01", "pages": 2, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential proclamation", "documentNumber": "6524", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Signed January 11, 1993; the proclaimed holiday was January 18. GovInfo’s original two-page source shares its folios with unrelated items. The separate PDF preserves only the proclamation and its official filing and publication notes.", "citation": "George Bush, “Proclamation 6524—Martin Luther King, Jr., Federal Holiday, 1993,” January 11, 1993, Weekly Compilation of Presidential Documents 29, no. 2 (January 18, 1993), pp. 33–34. GovInfo."}, {"id": "fr-1993-01-27-pg6339-acda-delegation", "folderId": "fr-1993-01-27-pg6339", "folderTitle": "Federal Register, vol. 58, no. 16", "folderDate": "1993-01-27", "folderLocalId": "Printed p. 6339; issue PDF p. 161", "catalogUrl": "https://www.govinfo.gov/content/pkg/FR-1993-01-27/pdf/FR-1993-01-27.pdf#page=161", "title": "Bush delegates responsibility for the 1992 ACDA annual report", "date": "1993-01-15", "seenDate": "1993-01-15", "documentDate": "1993-01-15", "year": "1993", "month": "1993-01", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential memorandum", "documentNumber": "FR Doc. 93–2157", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Signed January 15 and printed January 27. This temporary delegation concerns the 1992 agency report only and requires consultation with the Secretaries of State and Defense. The separate PDF is the complete one-page Federal Register facsimile, including the signature and filing note.", "citation": "George Bush, “Delegation of Responsibilities Under Public Law 87–297,” presidential memorandum, January 15, 1993, Federal Register 58, no. 16 (January 27, 1993), p. 6339, FR Doc. 93–2157. GovInfo."}, {"id": "ppp-2257-science-technology-policy", "folderId": "ppp-1992-book2-doc-pg2257", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–93, Book II", "folderDate": "1993-01-15", "folderLocalId": "Printed pp. 2257–2258; GovInfo item PDF pp. 1–2", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2257", "title": "Bush’s letter to congressional leaders on science and technology policy", "date": "1993-01-15", "seenDate": "1993-01-15", "documentDate": "1993-01-15", "year": "1993", "month": "1993-01", "pages": 2, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential letter", "documentNumber": "PPP-1992-book2-doc-pg2257", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Bush summarizes his administration’s civilian research and education initiatives and identifies institutional challenges for its successors. Separate PDF preserves the letter, signature, editorial recipient note, and original pagination, excluding adjacent entries on both folios.", "citation": "George Bush, “Letter to Congressional Leaders on Science and Technology Policy,” January 15, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–93, Book II, pp. 2257–2258. GovInfo PDF pp. 1–2."}, {"id": "ppp-2217-budget-deferrals", "folderId": "ppp-1992-book2-doc-pg2217-2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–93, Book II", "folderDate": "1992-12-30", "folderLocalId": "Printed p. 2217; GovInfo item PDF p. 1", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2217-2", "title": "Letter to Congressional Leaders Transmitting Budget Deferrals", "date": "1992-12-30", "seenDate": "1992-12-30", "documentDate": "1992-12-30", "year": "1992", "month": "1992-12", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential letter", "documentNumber": "PPP-1992-book2-doc-pg2217-2", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Budget-deferrals transmittal; includes the letter, signature, and editorial recipient note, not the attached report.", "citation": "George Bush, “Letter to Congressional Leaders Transmitting Budget Deferrals,” December 30, 1992, Public Papers of the Presidents of the United States: George Bush, 1992–93, Book II, p. 2217. GovInfo PDF p. 1."}, {"id": "ppp-2217-canadian-plywood-tariff", "folderId": "ppp-1992-book2-doc-pg2217", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–93, Book II", "folderDate": "1992-12-30", "folderLocalId": "Printed p. 2217; GovInfo item PDF p. 1", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2217", "title": "Letter to Congressional Leaders Transmitting a Report on Tariff Modifications on Canadian Plywood", "date": "1992-12-30", "seenDate": "1992-12-30", "documentDate": "1992-12-30", "year": "1992", "month": "1992-12", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential letter", "documentNumber": "PPP-1992-book2-doc-pg2217", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Transmittal concerning the tariff on Canadian plywood; includes the letter and editorial recipient note, not the transmitted report.", "citation": "George Bush, “Letter to Congressional Leaders Transmitting a Report on Tariff Modifications on Canadian Plywood,” December 30, 1992, Public Papers of the Presidents of the United States: George Bush, 1992–93, Book II, p. 2217. GovInfo PDF p. 1."}, {"id": "ppp-2216-fitzwater-iran-contra-investigation", "folderId": "ppp-1992-book2-doc-pg2216-2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–93, Book II", "folderDate": "1992-12-30", "folderLocalId": "Printed pp. 2216–2217; GovInfo item PDF pp. 1–2", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2216-2", "title": "Statement by Press Secretary Fitzwater on the Iran-Contra Investigation", "date": "1992-12-30", "seenDate": "1992-12-30", "documentDate": "1992-12-30", "year": "1992", "month": "1992-12", "pages": 2, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Press secretary statement", "documentNumber": "PPP-1992-book2-doc-pg2216-2", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Fitzwater announced that Bush requested release of his deposition. This is the public statement, not the deposition or underlying records.", "citation": "Marlin Fitzwater, “Statement by Press Secretary Fitzwater on the Iran-Contra Investigation,” December 30, 1992, Public Papers of the Presidents of the United States: George Bush, 1992–93, Book II, pp. 2216–2217. GovInfo PDF pp. 1–2."}, {"id": "ppp-2204-yugoslav-refugees", "folderId": "ppp-1992-book2-doc-pg2204", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–93, Book II", "folderDate": "1992-12-18", "folderLocalId": "Printed p. 2204; GovInfo item PDF p. 1", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2204", "title": "Presidential Determination No. 93–6—Memorandum on Assistance to Refugees of the Former Yugoslavia", "date": "1992-12-18", "seenDate": "1992-12-18", "documentDate": "1992-12-18", "year": "1992", "month": "1992-12", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential determination", "documentNumber": "PPP-1992-book2-doc-pg2204", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Humanitarian eligibility determination. The Federal Register filing note is December 28, separately from the December 18 memorandum date.", "citation": "George Bush, “Presidential Determination No. 93–6—Memorandum on Assistance to Refugees of the Former Yugoslavia,” December 18, 1992, Public Papers of the Presidents of the United States: George Bush, 1992–93, Book II, p. 2204. GovInfo PDF p. 1."}, {"id": "ppp-2204-republic-of-korea-elections", "folderId": "ppp-1992-book2-doc-pg2204-2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–93, Book II", "folderDate": "1992-12-18", "folderLocalId": "Printed p. 2204; GovInfo item PDF p. 1", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2204-2", "title": "Statement by Press Secretary Fitzwater on the Elections in the Republic of Korea", "date": "1992-12-18", "seenDate": "1992-12-18", "documentDate": "1992-12-18", "year": "1992", "month": "1992-12", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Press secretary statement", "documentNumber": "PPP-1992-book2-doc-pg2204-2", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Statement congratulating Kim Young Sam and acknowledging outgoing President Roh Tae Woo.", "citation": "Marlin Fitzwater, “Statement by Press Secretary Fitzwater on the Elections in the Republic of Korea,” December 18, 1992, Public Papers of the Presidents of the United States: George Bush, 1992–93, Book II, p. 2204. GovInfo PDF p. 1."}, {"id": "ppp-2213-norwegian-whaling", "folderId": "ppp-1992-book2-doc-pg2213-2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–93, Book II", "folderDate": "1992-12-23", "folderLocalId": "Printed pp. 2213–2214; GovInfo item PDF pp. 1–2", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2213-2", "title": "Letter to Congressional Leaders Reporting on Whaling Activities of Norway", "date": "1992-12-23", "seenDate": "1992-12-23", "documentDate": "1992-12-23", "year": "1992", "month": "1992-12", "pages": 2, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential letter", "documentNumber": "PPP-1992-book2-doc-pg2213-2", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Bush reports on Norway’s whaling activities and explains his decision not to direct sanctions at that time. Includes the original recipient note.", "citation": "George Bush, “Letter to Congressional Leaders Reporting on Whaling Activities of Norway,” December 23, 1992, Public Papers of the Presidents of the United States: George Bush, 1992–93, Book II, pp. 2213–2214. GovInfo PDF pp. 1–2."}, {"id": "ppp-2214-griffin-recess-appointment", "folderId": "ppp-1992-book2-doc-pg2214", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–93, Book II", "folderDate": "1992-12-29", "folderLocalId": "Printed pp. 2214–2215; GovInfo item PDF pp. 1–2", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2/PPP-1992-book2-doc-pg2214", "title": "Recess Appointment of Brian C. Griffin as Chairman of the Administrative Conference of the United States", "date": "1992-12-29", "seenDate": "1992-12-29", "documentDate": "1992-12-29", "year": "1992", "month": "1992-12", "pages": 2, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Appointment announcement", "documentNumber": "PPP-1992-book2-doc-pg2214", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "The printed continuation ends on p. 2215; the GovInfo HTML continuation marker instead says 2216. The standalone PDF follows the printed folios and excludes pp. 2215–2216 neighboring entries.", "citation": "The White House, “Recess Appointment of Brian C. Griffin as Chairman of the Administrative Conference of the United States,” December 29, 1992, Public Papers of the Presidents of the United States: George Bush, 1992–93, Book II, pp. 2214–2215. GovInfo PDF pp. 1–2."}, {"id": "ppp-2240-alaska-mineral-resources", "folderId": "ppp-1992-book2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–93, Book II", "folderDate": "1993-01-08", "folderLocalId": "Printed p. 2240; full-book PDF scan 962", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2", "pdfUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/pdf/PPP-1992-book2.pdf#page=962", "title": "Letter to Congressional Leaders Transmitting a Report on Alaska’s Mineral Resources", "date": "1993-01-08", "seenDate": "1993-01-08", "documentDate": "1993-01-08", "year": "1993", "month": "1993-01", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential letter", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "The annual report draws on information from the U.S. Geological Survey, Bureau of Mines and other federal agencies. The standalone PDF includes the recipient note and excludes neighboring entries.", "citation": "George Bush, “Letter to Congressional Leaders Transmitting a Report on Alaska’s Mineral Resources,” January 8, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–93, Book II, p. 2240 (full-book PDF scan 962)."}, {"id": "ppp-2241-federal-advisory-committees", "folderId": "ppp-1992-book2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–93, Book II", "folderDate": "1993-01-11", "folderLocalId": "Printed p. 2241; full-book PDF scan 963", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2", "pdfUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/pdf/PPP-1992-book2.pdf#page=963", "title": "Letter to Congressional Leaders Transmitting the Report on Federal Advisory Committees", "date": "1993-01-11", "seenDate": "1993-01-11", "documentDate": "1993-01-11", "year": "1993", "month": "1993-01", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential letter", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "The transmittal identifies the 21st annual report, for fiscal year 1992. The standalone PDF includes the recipient note and excludes neighboring entries.", "citation": "George Bush, “Letter to Congressional Leaders Transmitting the Report on Federal Advisory Committees,” January 11, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–93, Book II, p. 2241 (full-book PDF scan 963)."}, {"id": "ppp-2241-commodity-credit-corporation", "folderId": "ppp-1992-book2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–93, Book II", "folderDate": "1993-01-11", "folderLocalId": "Printed p. 2241; full-book PDF scan 963", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2", "pdfUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/pdf/PPP-1992-book2.pdf#page=963", "title": "Letter to Congressional Leaders Transmitting the Report of the Commodity Credit Corporation", "date": "1993-01-11", "seenDate": "1993-01-11", "documentDate": "1993-01-11", "year": "1993", "month": "1993-01", "pages": 1, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential letter", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "The January 1993 letter transmits a report for fiscal year 1989, not 1992. The standalone PDF includes the recipient note and excludes neighboring entries.", "citation": "George Bush, “Letter to Congressional Leaders Transmitting the Report of the Commodity Credit Corporation,” January 11, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–93, Book II, p. 2241 (full-book PDF scan 963)."}, {"id": "ppp-2241-disability-community-tribute", "folderId": "ppp-1992-book2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–93, Book II", "folderDate": "1993-01-12", "folderLocalId": "Printed pp. 2241–2243; full-book PDF scans 963–965", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2", "pdfUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/pdf/PPP-1992-book2.pdf#page=963", "title": "Remarks at a Disability Community Tribute to the President", "date": "1993-01-12", "seenDate": "1993-01-12", "documentDate": "1993-01-12", "year": "1993", "month": "1993-01", "pages": 3, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Public remarks", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Bush reflects on the Americans with Disabilities Act and says he wants to stay involved as a private citizen. The standalone PDF preserves the complete item and printed note; neighboring entries are excluded.", "citation": "George Bush, “Remarks at a Disability Community Tribute to the President,” January 12, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–93, Book II, pp. 2241–2243 (full-book PDF scans 963–965)."}, {"id": "ppp-2246-national-strategy-environment", "folderId": "ppp-1992-book2", "folderTitle": "Public Papers of the Presidents: George Bush, 1992–93, Book II", "folderDate": "1993-01-13", "folderLocalId": "Printed pp. 2246–2249; full-book PDF scans 968–971", "catalogUrl": "https://www.govinfo.gov/app/details/PPP-1992-book2", "pdfUrl": "https://www.govinfo.gov/content/pkg/PPP-1992-book2/pdf/PPP-1992-book2.pdf#page=968", "title": "Letter to Congressional Leaders on the National Strategy on the Environment", "date": "1993-01-13", "seenDate": "1993-01-13", "documentDate": "1993-01-13", "year": "1993", "month": "1993-01", "pages": 4, "chapterId": "transition-accounting", "chapter": "Transition and Accounting", "themes": [], "documentType": "Presidential letter", "evidenceStatus": "direct-scan-itemized", "needsItemization": false, "evidence": "Bush recounts the administration’s environmental policy and argues for linking trade liberalization with environmental cooperation. The standalone PDF preserves the complete item and printed note; neighboring entries are excluded.", "citation": "George Bush, “Letter to Congressional Leaders on the National Strategy on the Environment,” January 13, 1993, Public Papers of the Presidents of the United States: George Bush, 1992–93, Book II, pp. 2246–2249 (full-book PDF scans 968–971)."}]);
  const records = documentData?.documents?.length ? [...documentData.documents, ...supplementalScans].map(record => folioCorrections[record.id] ? {...record, ...folioCorrections[record.id]} : record) : folderData?.records || [];
  const folders = documentData?.folders?.length ? documentData.folders : folderData?.records || [];
  const chapters = folderData?.chapters || [];
  const coverage = documentData?.metadata ? {...documentData.metadata, documentCount: records.length, directItemizedDocumentCount: (documentData.metadata.directItemizedDocumentCount || 0) + supplementalScans.length} : null;
  const isDocumentIndex = Boolean(documentData?.documents?.length);
  const pageSize = 24;
  const state = {
    query: "",
    chapter: "all",
    theme: "all",
    year: "all",
    type: "all",
    sort: "date-asc",
    page: 1,
    selectedId: records[0]?.id || "",
  };

  const els = {
    heroStats: document.querySelector("#heroStats"),
    searchInput: document.querySelector("#searchInput"),
    chapterFilter: document.querySelector("#chapterFilter"),
    yearFilter: document.querySelector("#yearFilter"),
    typeFilter: document.querySelector("#typeFilter"),
    themeFilter: document.querySelector("#themeFilter"),
    sortControl: document.querySelector("#sortControl"),
    resultCount: document.querySelector("#resultCount"),
    coverageStats: document.querySelector("#coverageStats"),
    monthStrip: document.querySelector("#monthStrip"),
    recordsList: document.querySelector("#recordsList"),
    detailPanel: document.querySelector("#detailPanel"),
    chapterCards: document.querySelector("#chapterCards"),
    pager: document.querySelector("#pager"),
    resetFilters: document.querySelector("#resetFilters"),
  };

  const dateFormatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const longDateFormatter = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function localDate(isoDate) {
    return new Date(`${isoDate}T12:00:00`);
  }

  function formatDate(isoDate) {
    return dateFormatter.format(localDate(isoDate));
  }

  function formatLongDate(isoDate) {
    return longDateFormatter.format(localDate(isoDate));
  }

  function prettyTitle(title) {
    return title
      .replace(
        /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday) ([A-Z][a-z]+) (\d{1,2}) (\d{4})(.*)$/,
        "$1, $2 $3, $4$5"
      )
      .replace(/^Magazines ([A-Z][a-z]+) (\d{1,2}) (\d{4})(.*)$/, "Magazines, $1 $2, $3$4");
  }

  function countBy(items, getter) {
    return items.reduce((acc, item) => {
      const key = getter(item);
      acc.set(key, (acc.get(key) || 0) + 1);
      return acc;
    }, new Map());
  }

  function allThemes() {
    const counts = new Map();
    records.forEach((record) => {
      record.themes.forEach((theme) => {
        const current = counts.get(theme.id) || { ...theme, count: 0 };
        current.count += 1;
        counts.set(theme.id, current);
      });
    });
    return Array.from(counts.values()).sort((a, b) => b.count - a.count);
  }

  function searchHaystack(record) {
    return [
      record.title,
      record.id,
      record.parentPacketId,
      record.naId,
      record.folderNaId,
      record.localId,
      record.folderLocalId,
      record.containerId,
      record.folderContainerId,
      record.foia,
      record.chapter,
      record.type,
      record.documentNumber,
      record.documentType,
      record.documentDate,
      record.folderTitle,
      record.directScanCategory,
      record.directScanDisposition,
      record.directScanItemizationStatus,
      record.directScanItemizationNote,
      record.evidenceStatus,
      record.restriction,
      record.classification,
      record.excerpt,
      record.themes.map((theme) => theme.label).join(" "),
      record.keywords?.join(" "),
      record.searchTerms?.join(" "),
    ]
      .join(" ")
      .toLowerCase();
  }

  function filteredRecords() {
    const queryTerms = state.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const filtered = records.filter((record) => {
      const haystack = searchHaystack(record);
      const matchesQuery = !queryTerms.length || queryTerms.every((term) => haystack.includes(term));
      const matchesChapter = state.chapter === "all" || record.chapterId === state.chapter;
      const matchesTheme =
        state.theme === "all" || record.themes.some((theme) => theme.id === state.theme);
      const matchesYear = state.year === "all" || record.year === state.year;
      const matchesType =
        state.type === "all" || (record.documentType || record.type) === state.type;
      return matchesQuery && matchesChapter && matchesTheme && matchesYear && matchesType;
    });

    return filtered.sort((a, b) => {
      if (state.sort === "date-desc") {
        return b.date.localeCompare(a.date) || a.title.localeCompare(b.title);
      }
      if (state.sort === "title-asc") {
        return a.title.localeCompare(b.title) || a.date.localeCompare(b.date);
      }
      return a.date.localeCompare(b.date) || a.title.localeCompare(b.title);
    });
  }

  function catalogSearchUrl(record) {
    const params = new URLSearchParams();
    params.set("search_api_fulltext", record.folderTitle || record.title);
    params.set("f[0]", "presidential_daily_type:Presidential Daily Files");
    return `https://www.bush41library.gov/digital-research-room/search?${params.toString()}`;
  }

  function renderHero() {
    const recordLabel = coverage?.directFolderScanCount
      ? "Document/source records"
      : isDocumentIndex
        ? "Listed documents"
        : "Daily File catalog records";
    els.heroStats.innerHTML = [
      [records.length.toLocaleString(), recordLabel],
      [(coverage?.folderCount || folders.length).toLocaleString(), "Daily File folders"],
      [chapters.length.toLocaleString(), "Book chapter files"],
    ]
      .map(
        ([number, label]) => `
          <div class="stat">
            <strong>${number}</strong>
            <span>${label}</span>
          </div>
        `
      )
      .join("");
  }

  function renderCoverage() {
    if (!els.coverageStats) return;
    if (!coverage) {
      els.coverageStats.textContent =
        "Folder-level index only. Run scripts/build-seen-documents.mjs for document-level coverage.";
      return;
    }
    els.coverageStats.innerHTML = `
      <strong>${coverage.documentCount.toLocaleString()}</strong> document/source records from
      <strong>${coverage.folderCount.toLocaleString()}</strong> Daily File folders:
      <strong>${(coverage.redactionSheetDocumentCount || 0).toLocaleString()}</strong> numbered withdrawal-sheet rows plus
      <strong>${(coverage.directFolderScanCount || 0).toLocaleString()}</strong> direct folder scans
      (<strong>${(coverage.directSingleDocumentScanCount || 0).toLocaleString()}</strong> single-document,
      <strong>${(coverage.directPacketScanCount || 0).toLocaleString()}</strong> packet scans needing itemization),
      with <strong>${(coverage.directItemizedDocumentCount || 0).toLocaleString()}</strong> itemized direct-scan child records.
      <strong>${(coverage.foldersStillUnrepresented || 0).toLocaleString()}</strong> folders remain unrepresented at folder-scan level.
    `;
  }

  function renderStaticFilters() {
    const chapterCounts = countBy(records, (record) => record.chapterId);
    const allCount = records.length;
    els.chapterFilter.innerHTML = [
      `<button class="filter-button" type="button" data-chapter="all" aria-pressed="true">
        <span>All chapters</span><span class="filter-count">${allCount}</span>
      </button>`,
      ...chapters.map(
        (chapter) => `
          <button class="filter-button" type="button" data-chapter="${escapeHtml(chapter.id)}" aria-pressed="false">
            <span>${escapeHtml(chapter.title)}</span>
            <span class="filter-count">${chapterCounts.get(chapter.id) || 0}</span>
          </button>
        `
      ),
    ].join("");

    const years = Array.from(new Set(records.map((record) => record.year))).sort();
    els.yearFilter.innerHTML = [
      `<option value="all">All years</option>`,
      ...years.map((year) => `<option value="${year}">${year}</option>`),
    ].join("");

    const types = Array.from(new Set(records.map((record) => record.documentType || record.type))).sort();
    els.typeFilter.innerHTML = [
      `<option value="all">All types</option>`,
      ...types.map((type) => `<option value="${escapeHtml(type)}">${escapeHtml(type)}</option>`),
    ].join("");

    els.themeFilter.innerHTML = [
      `<button class="chip-button" type="button" data-theme="all" aria-pressed="true">
        <span>All themes</span><span class="filter-count">${records.length}</span>
      </button>`,
      ...allThemes().map(
        (theme) => `
          <button class="chip-button" type="button" data-theme="${escapeHtml(theme.id)}" aria-pressed="false">
            <span>${escapeHtml(theme.label)}</span>
            <span class="filter-count">${theme.count}</span>
          </button>
        `
      ),
    ].join("");
  }

  function renderMonthStrip(items) {
    const months = Array.from(new Set(records.map((record) => record.month))).sort();
    const counts = countBy(items, (record) => record.month);
    const max = Math.max(1, ...months.map((month) => counts.get(month) || 0));

    els.monthStrip.innerHTML = months
      .map((month) => {
        const count = counts.get(month) || 0;
        const height = count ? Math.max(0.35, (count / max) * 2.8) : 0.15;
        return `<span class="month-bar" style="height:${height}rem" title="${month}: ${count} records"></span>`;
      })
      .join("");
  }

  function renderRecords(items) {
    const maxPage = Math.max(1, Math.ceil(items.length / pageSize));
    state.page = Math.min(state.page, maxPage);
    const start = (state.page - 1) * pageSize;
    const visible = items.slice(start, start + pageSize);

    if (visible.length && !visible.some((record) => record.id === state.selectedId)) {
      state.selectedId = visible[0].id;
    }

    if (!visible.length) {
      els.recordsList.innerHTML = `<div class="empty-state">No records match the current filters.</div>`;
      els.pager.innerHTML = "";
      return;
    }

    els.recordsList.innerHTML = visible
      .map((record) => {
        const title = prettyTitle(record.title);
        const selected = record.id === state.selectedId ? " is-selected" : "";
        const tags = record.themes
          .map((theme) => `<span class="tag">${escapeHtml(theme.label)}</span>`)
          .join("");
        const catalogId = record.folderNaId || record.naId;
        const folderLabel = record.folderLocalId || record.localId || "";
        const typeLabel = record.documentType || record.type;
        const numberLabel =
          record.evidenceStatus === "direct-folder-scan"
            ? "Direct scan"
            : record.evidenceStatus === "direct-scan-itemized"
              ? "Direct item"
            : record.documentNumber
              ? `Doc ${record.documentNumber}`
              : "";
        return `
          <article class="record-card${selected}">
            <div class="record-head">
              <div>
                <div class="record-meta">
                  <span>${escapeHtml(record.chapter)}</span>
                  <span>${catalogId ? "NAID " + escapeHtml(catalogId) : "Folder " + escapeHtml(folderLabel)}</span>
                  ${numberLabel ? `<span>${escapeHtml(numberLabel)}</span>` : ""}
                </div>
                <h3 class="record-title">${escapeHtml(title)}</h3>
              </div>
              <div class="record-date">${formatDate(record.seenDate || record.date)}</div>
            </div>
            <div class="tag-row">${tags}</div>
            <div class="record-meta">
              <span>${escapeHtml(typeLabel)}</span>
              ${record.pages ? `<span>${record.pages} pp.</span>` : ""}
              ${record.documentDate ? `<span>Document ${formatDate(record.documentDate)}</span>` : ""}
              ${folderLabel ? `<span>Folder ${escapeHtml(folderLabel)}</span>` : ""}
              ${
                record.needsItemization
                  ? `<span>Needs itemization</span>`
                  : record.evidenceStatus === "direct-folder-scan"
                    ? `<span>Single direct scan</span>`
                    : record.evidenceStatus === "direct-scan-itemized"
                      ? `<span>Itemized direct scan</span>`
                  : ""
              }
              ${record.classification ? `<span>${escapeHtml(record.classification)}</span>` : ""}
            </div>
            <div class="record-actions">
              <button type="button" data-select="${escapeHtml(record.id)}">
                <i data-lucide="panel-right-open" aria-hidden="true"></i>
                <span>Detail</span>
              </button>
              <a class="link-button secondary" href="${escapeHtml(record.catalogUrl)}" target="_blank" rel="noreferrer">
                <i data-lucide="external-link" aria-hidden="true"></i>
                <span>Catalog</span>
              </a>
              ${standalonePdfs[record.id] ? `<a class="link-button secondary" href="${escapeHtml(standalonePdfs[record.id])}" target="_blank" rel="noreferrer">Document PDF</a>` : ""}
              ${
                record.pdfUrl
                  ? `<a class="link-button secondary" href="${escapeHtml(record.pdfUrl.replace('https://s3.amazonaws.com/NARAprodstorage/lz/', 'https://catalog.archives.gov/medialz/'))}" target="_blank" rel="noreferrer">
                      <i data-lucide="file-text" aria-hidden="true"></i>
                      <span>Folder PDF</span>
                    </a>`
                  : ""
              }
              <button class="secondary" type="button" data-copy="${escapeHtml(record.id)}">
                <i data-lucide="copy" aria-hidden="true"></i>
                <span>Citation</span>
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    els.pager.innerHTML = `
      <button type="button" data-page="prev" ${state.page === 1 ? "disabled" : ""}>
        <i data-lucide="chevron-left" aria-hidden="true"></i>
        <span>Previous</span>
      </button>
      <span class="pager-status">Page ${state.page} of ${maxPage}</span>
      <button type="button" data-page="next" ${state.page === maxPage ? "disabled" : ""}>
        <span>Next</span>
        <i data-lucide="chevron-right" aria-hidden="true"></i>
      </button>
    `;
  }

  function renderDetail(items) {
    if (!items.length) {
      els.detailPanel.innerHTML = `<p class="empty-state">No selected document in this filter set.</p>`;
      return;
    }

    const record =
      items.find((candidate) => candidate.id === state.selectedId) ||
      records.find((candidate) => candidate.id === state.selectedId) ||
      items[0];

    if (!record) {
      els.detailPanel.innerHTML = `<p class="empty-state">Select a document to see details.</p>`;
      return;
    }

    const title = prettyTitle(record.title);
    const themes = record.themes
      .map((theme) => `<span class="tag">${escapeHtml(theme.label)}</span>`)
      .join("");
    const keywords = record.keywords?.length
      ? record.keywords.map((keyword) => `<span class="tag">${escapeHtml(keyword)}</span>`).join("")
      : `<span class="tag">Chronology</span>`;
    const catalogId = record.folderNaId || record.naId;
    const typeLabel = record.documentType || record.type;
    const documentLabel =
      record.evidenceStatus === "direct-folder-scan"
        ? typeLabel
        : `${record.documentNumber} ${typeLabel}`;

    els.detailPanel.innerHTML = `
      <p class="eyebrow">Selected document</p>
      <h3>${escapeHtml(title)}</h3>
      <div class="tag-row">${themes}</div>
      <div class="tag-row">${keywords}</div>
      <dl class="detail-list">
        ${
          record.documentNumber
            ? `<div class="detail-row">
                <dt>Document</dt>
                <dd>${escapeHtml(documentLabel)}</dd>
              </div>`
            : ""
        }
        <div class="detail-row">
          <dt>Seen/Filed</dt>
          <dd>${formatLongDate(record.seenDate || record.date)}</dd>
        </div>
        ${
          record.documentDate
            ? `<div class="detail-row">
                <dt>Doc Date</dt>
                <dd>${formatLongDate(record.documentDate)}</dd>
              </div>`
            : ""
        }
        ${
          record.folderTitle
            ? `<div class="detail-row">
                <dt>Folder</dt>
                <dd>${escapeHtml(record.folderTitle)}</dd>
              </div>`
            : ""
        }
        ${
          record.pages
            ? `<div class="detail-row">
                <dt>Pages</dt>
                <dd>${record.pages}</dd>
              </div>`
            : ""
        }
        ${
          record.restriction
            ? `<div class="detail-row">
                <dt>Restriction</dt>
                <dd>${escapeHtml(record.restriction)}</dd>
              </div>`
            : ""
        }
        ${
          record.classification
            ? `<div class="detail-row">
                <dt>Class.</dt>
                <dd>${escapeHtml(record.classification)}</dd>
              </div>`
            : ""
        }
        <div class="detail-row">
          <dt>Evidence</dt>
          <dd>${escapeHtml(record.evidence || "NARA Catalog record")}</dd>
        </div>
        ${
          record.excerpt
            ? `<div class="detail-row">
                <dt>OCR Start</dt>
                <dd>${escapeHtml(record.excerpt)}</dd>
              </div>`
            : ""
        }
        ${
          record.evidenceStatus === "direct-folder-scan" || record.evidenceStatus === "direct-scan-itemized"
            ? `<div class="detail-row">
                <dt>Audit</dt>
                <dd>${
                  record.needsItemization
                    ? "Direct packet scan; item-by-item page audit still needed."
                    : escapeHtml(record.directScanItemizationNote || "Direct scan treated as one source document.")
                }</dd>
              </div>`
            : ""
        }
        <div class="detail-row">
          <dt>Chapter</dt>
          <dd>${escapeHtml(record.chapter)}</dd>
        </div>
        <div class="detail-row">
          <dt>Catalog</dt>
          <dd>${catalogId ? "NAID " + escapeHtml(catalogId) : "Bush Library finding aid"}</dd>
        </div>
        <div class="detail-row">
          <dt>Folder ID</dt>
          <dd>${escapeHtml(record.folderLocalId || record.localId || "Unlisted")}</dd>
        </div>
        <div class="detail-row">
          <dt>Container</dt>
          <dd>${escapeHtml(record.folderContainerId || record.containerId || "Unlisted")}</dd>
        </div>
      </dl>
      <div class="citation-box">${escapeHtml(record.citation)}</div>
      <div class="detail-actions">
        <a class="link-button" href="${escapeHtml(record.catalogUrl)}" target="_blank" rel="noreferrer">
          <i data-lucide="archive" aria-hidden="true"></i>
          <span>Open Catalog</span>
        </a>
        <a class="link-button secondary" href="${escapeHtml(catalogSearchUrl(record))}" target="_blank" rel="noreferrer">
          <i data-lucide="search" aria-hidden="true"></i>
          <span>Bush Search</span>
        </a>
        ${standalonePdfs[record.id] ? `<a class="link-button secondary" href="${escapeHtml(standalonePdfs[record.id])}" target="_blank" rel="noreferrer">Document PDF</a>` : ""}
              ${
          record.pdfUrl
            ? `<a class="link-button secondary" href="${escapeHtml(record.pdfUrl.replace('https://s3.amazonaws.com/NARAprodstorage/lz/', 'https://catalog.archives.gov/medialz/'))}" target="_blank" rel="noreferrer">
                <i data-lucide="file-text" aria-hidden="true"></i>
                <span>Folder PDF</span>
              </a>`
            : ""
        }
        <button class="tool-button secondary" type="button" data-copy="${escapeHtml(record.id)}">
          <i data-lucide="copy" aria-hidden="true"></i>
          <span>Copy</span>
        </button>
      </div>
    `;
  }

  function renderChapters() {
    const counts = countBy(records, (record) => record.chapterId);
    els.chapterCards.innerHTML = chapters
      .map(
        (chapter) => `
          <article class="chapter-card">
            <div class="chapter-count">
              <span>${escapeHtml(chapter.dateRange)}</span>
              <strong>${counts.get(chapter.id) || 0}</strong>
            </div>
            <h3>${escapeHtml(chapter.title)}</h3>
            <p>${escapeHtml(chapter.question)}</p>
          </article>
        `
      )
      .join("");
  }

  function updatePressedStates() {
    document.querySelectorAll("[data-chapter]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.chapter === state.chapter));
    });
    document.querySelectorAll("[data-theme]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.theme === state.theme));
    });
    els.yearFilter.value = state.year;
    els.typeFilter.value = state.type;
    els.sortControl.value = state.sort;
  }

  function refreshIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  function render() {
    const items = filteredRecords();
    const label = coverage?.directFolderScanCount
      ? "source records"
      : isDocumentIndex
        ? "documents"
        : "records";
    els.resultCount.textContent = `${items.length.toLocaleString()} ${label}`;
    renderMonthStrip(items);
    renderRecords(items);
    renderDetail(items);
    updatePressedStates();
    refreshIcons();
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.append(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    showToast("Citation copied");
  }

  function showToast(message) {
    const existing = document.querySelector(".toast");
    if (existing) existing.remove();
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.append(toast);
    setTimeout(() => toast.remove(), 2200);
  }

  function resetFilters() {
    state.query = "";
    state.chapter = "all";
    state.theme = "all";
    state.year = "all";
    state.type = "all";
    state.sort = "date-asc";
    state.page = 1;
    els.searchInput.value = "";
    render();
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", (event) => {
      state.query = event.target.value;
      state.page = 1;
      render();
    });

    els.yearFilter.addEventListener("change", (event) => {
      state.year = event.target.value;
      state.page = 1;
      render();
    });

    els.typeFilter.addEventListener("change", (event) => {
      state.type = event.target.value;
      state.page = 1;
      render();
    });

    els.sortControl.addEventListener("change", (event) => {
      state.sort = event.target.value;
      state.page = 1;
      render();
    });

    els.resetFilters.addEventListener("click", resetFilters);

    document.addEventListener("click", (event) => {
      const chapterButton = event.target.closest("[data-chapter]");
      if (chapterButton) {
        state.chapter = chapterButton.dataset.chapter;
        state.page = 1;
        render();
        return;
      }

      const themeButton = event.target.closest("[data-theme]");
      if (themeButton) {
        state.theme = themeButton.dataset.theme;
        state.page = 1;
        render();
        return;
      }

      const selectButton = event.target.closest("[data-select]");
      if (selectButton) {
        state.selectedId = selectButton.dataset.select;
        render();
        return;
      }

      const copyButton = event.target.closest("[data-copy]");
      if (copyButton) {
        const record = records.find((candidate) => candidate.id === copyButton.dataset.copy);
        if (record) copyText(record.citation);
        return;
      }

      const pageButton = event.target.closest("[data-page]");
      if (pageButton && !pageButton.disabled) {
        state.page += pageButton.dataset.page === "next" ? 1 : -1;
        render();
      }
    });
  }

  function boot() {
    if (!records.length) {
      document.body.innerHTML = `<main class="empty-state">No document data is available.</main>`;
      return;
    }
    renderHero();
    renderCoverage();
    renderStaticFilters();
    renderChapters();
    bindEvents();
    render();
  }

  boot();
})();
