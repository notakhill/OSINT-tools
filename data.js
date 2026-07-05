const TOOLKIT = [
  {
    id: "india",
    label: "India — local sources",
    code: "IN-01",
    tools: [
      { name: "MCA21 company/LLP search", url: "https://www.mca.gov.in/mcafoportal/companyLLPMasterData.do", note: "Official company & LLP registry lookup" },
      { name: "GST taxpayer search", url: "https://services.gst.gov.in/services/searchtp", note: "Verify GSTIN, business legal name, status" },
      { name: "Udyam registration search", url: "https://udyamregistration.gov.in/Udyam_Verify.aspx", note: "MSME registration verification" },
      { name: "Trademark search (IP India)", url: "https://ipindiaonline.gov.in/tmrpublicsearch/frmmain.aspx", note: "Registered trademarks" },
      { name: "Zauba Corp", url: "https://www.zaubacorp.com/", note: "MCA data reformatted — director networks, group companies" },
      { name: "Tofler", url: "https://www.tofler.in/", note: "Company financials, director/shareholding graphs" },
      { name: "VAHAN (Parivahan)", url: "https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml", note: "Vehicle registration, RC, insurance/PUC status" },
      { name: "Sarathi (driving licence)", url: "https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do", note: "DL verification portal" },
      { name: "eCourts India", url: "https://ecourts.gov.in/ecourts_home/", note: "Case status across district & high courts" },
      { name: "NJDG — National Judicial Data Grid", url: "https://njdg.ecourts.gov.in/", note: "Aggregated pendency & case-flow data" },
      { name: "Indian Kanoon", url: "https://indiankanoon.org/", note: "Full-text case law search engine" },
      { name: "National Voter Service Portal", url: "https://voters.eci.gov.in/", note: "Voter enrolment services" },
      { name: "Electoral search (ECI)", url: "https://electoralsearch.eci.gov.in/", note: "Search own entry in electoral rolls" },
      { name: "data.gov.in", url: "https://data.gov.in/", note: "National open data portal" },
      { name: "RTI Online", url: "https://rtionline.gov.in/", note: "File RTI requests to central ministries" },
      { name: "Bhuvan (ISRO)", url: "https://bhuvan.nrsc.gov.in/", note: "Indian satellite imagery & thematic maps" },
      { name: "Bhulekh (Uttar Pradesh)", url: "http://upbhulekh.gov.in/", note: "UP land records" },
      { name: "Mahabhulekh (Maharashtra)", url: "https://bhulekh.mahabhumi.gov.in/", note: "Maharashtra land records — needs Indian IP" },
      { name: "Dharani (Telangana)", url: "https://dharani.telangana.gov.in/", note: "Telangana land records" },
      { name: "Bhoomi (Karnataka)", url: "https://landrecords.karnataka.gov.in/", note: "Karnataka land records" },
      { name: "DORIS (Delhi)", url: "https://doris.delhigovt.nic.in/", note: "Delhi property registration index" },
      { name: "Truecaller", url: "https://www.truecaller.com/", note: "Caller-ID / spam lookup, India-founded" },
      { name: "JustDial", url: "https://www.justdial.com/", note: "Local business directory" },
      { name: "INRegistry WHOIS", url: "https://www.registry.in/WHOIS_Search_Result", note: ".in domain WHOIS lookup" },
      { name: "UNISHKA India OSINT toolkit", url: "https://unishka.substack.com/p/osint-of-india", note: "Curated writeup this section draws from" },
      { name: "paulpogoda/OSINT-Tools-India", url: "https://github.com/paulpogoda/OSINT-Tools-India", note: "GitHub-maintained India-specific link list" }
    ]
  },
  {
    id: "unified", label: "Unified search & frameworks", code: "GL-01",
    tools: [
      { name: "OSINT Framework", url: "https://osintframework.com/", note: "Category tree of tools" },
      { name: "IntelTechniques tools", url: "https://inteltechniques.com/tools/", note: "Michael Bazzell's search tool set" },
      { name: "SynapsInt", url: "https://synapsint.com/", note: "Multi-source unified lookup" },
      { name: "Criminal IP", url: "https://www.criminalip.io/", note: "Asset & threat search engine" },
      { name: "jivoi/awesome-osint", url: "https://github.com/jivoi/awesome-osint", note: "GitHub awesome-list" }
    ]
  },
  {
    id: "people", label: "People & username", code: "GL-02",
    tools: [
      { name: "WhatsMyName", url: "https://whatsmyname.app/", note: "Username enumeration across sites" },
      { name: "Sherlock", url: "https://github.com/sherlock-project/sherlock", note: "CLI username search" },
      { name: "Maigret", url: "https://github.com/soxoj/maigret", note: "Deeper username OSINT, HTML report" },
      { name: "IDCrawl", url: "https://www.idcrawl.com/", note: "People search aggregator" },
      { name: "TruePeopleSearch", url: "https://www.truepeoplesearch.com/", note: "US-focused people search" }
    ]
  },
  {
    id: "email", label: "Email & phone", code: "GL-03",
    tools: [
      { name: "Epieos", url: "https://epieos.com/", note: "Email → linked accounts" },
      { name: "holehe", url: "https://github.com/megadose/holehe", note: "Check email against 120+ sites" },
      { name: "h8mail", url: "https://github.com/khast3x/h8mail", note: "Breach-data email hunting" },
      { name: "PhoneInfoga", url: "https://github.com/sundowndev/PhoneInfoga", note: "Phone number OSINT framework" },
      { name: "ignorant", url: "https://github.com/megadose/ignorant", note: "Check phone against apps without notifying owner" }
    ]
  },
  {
    id: "social", label: "Social platforms", code: "GL-04",
    tools: [
      { name: "Nitter instances", url: "https://xnaas.github.io/nitter-instances/", note: "Twitter/X without login" },
      { name: "GHunt", url: "https://github.com/mxrch/GHunt", note: "Google account OSINT" },
      { name: "Instaloader", url: "https://instaloader.github.io/", note: "Instagram scraping" },
      { name: "Osintgram", url: "https://github.com/Datalux/Osintgram", note: "Instagram OSINT toolkit" },
      { name: "Reveddit", url: "https://www.reveddit.com/", note: "See removed Reddit content" }
    ]
  },
  {
    id: "domain", label: "Domain, IP & infrastructure", code: "GL-05",
    tools: [
      { name: "Shodan", url: "https://www.shodan.io", note: "Internet-connected device search" },
      { name: "Censys", url: "https://censys.io/", note: "Host & certificate search" },
      { name: "crt.sh", url: "https://crt.sh/", note: "Certificate transparency log search" },
      { name: "SecurityTrails", url: "https://securitytrails.com/", note: "Historical DNS/WHOIS" },
      { name: "urlscan.io", url: "https://urlscan.io/", note: "URL/page scan sandbox" },
      { name: "dnsdumpster", url: "https://dnsdumpster.com/", note: "DNS recon" }
    ]
  },
  {
    id: "threat", label: "Threat intel & malware", code: "GL-06",
    tools: [
      { name: "VirusTotal", url: "https://www.virustotal.com/gui/", note: "File/URL/hash reputation" },
      { name: "Malpedia", url: "https://malpedia.caad.fkie.fraunhofer.de/", note: "Malware family reference" },
      { name: "ANY.RUN", url: "https://app.any.run/", note: "Interactive sandbox" },
      { name: "AlienVault OTX", url: "https://otx.alienvault.com/", note: "Threat indicator sharing" },
      { name: "ThreatMiner", url: "https://www.threatminer.org/", note: "IOC pivoting" }
    ]
  },
  {
    id: "geo", label: "Geolocation & imagery", code: "GL-07",
    tools: [
      { name: "Yandex Images", url: "https://yandex.com/images/", note: "Often stronger reverse image search than Google" },
      { name: "Mapillary", url: "https://www.mapillary.com/app/", note: "Street-level imagery" },
      { name: "Wikimapia", url: "http://wikimapia.org/", note: "User-annotated maps" },
      { name: "PimEyes", url: "https://pimeyes.com/en/", note: "Facial-image search — use carefully, consent issues" },
      { name: "FotoForensics", url: "https://fotoforensics.com/", note: "Image error-level analysis" }
    ]
  },
  {
    id: "breach", label: "Breach & leak data", code: "GL-08",
    tools: [
      { name: "Have I Been Pwned", url: "https://haveibeenpwned.com/", note: "Breach exposure check" },
      { name: "DeHashed", url: "https://dehashed.com/", note: "Searchable breach index — paid" },
      { name: "Intelligence X", url: "https://intelx.io/", note: "Leak, darknet & document search" }
    ]
  },
  {
    id: "vehicle", label: "Vehicle & transport", code: "GL-09",
    tools: [
      { name: "Flightradar24", url: "https://www.flightradar24.com/", note: "Live flight tracking" },
      { name: "MarineTraffic", url: "https://www.marinetraffic.com/", note: "Vessel tracking" },
      { name: "ADS-B Exchange", url: "https://globe.adsbexchange.com/", note: "Unfiltered flight data" }
    ]
  },
  {
    id: "records", label: "Public & government records", code: "GL-10",
    tools: [
      { name: "OpenCorporates", url: "https://opencorporates.com/", note: "Global company registry aggregator" },
      { name: "ICIJ Offshore Leaks", url: "https://offshoreleaks.icij.org/", note: "Panama/Paradise/Pandora papers data" },
      { name: "LittleSis", url: "https://littlesis.org/", note: "Power/relationship mapping" },
      { name: "CourtListener", url: "https://www.courtlistener.com/", note: "US court opinions & dockets" }
    ]
  },
  {
    id: "privacy", label: "Privacy & secure comms", code: "GL-11",
    tools: [
      { name: "Signal", url: "https://signal.org/", note: "E2E messaging" },
      { name: "Tor Project", url: "https://www.torproject.org/download/", note: "Anonymized browsing" },
      { name: "Privacy Guides", url: "https://privacyguides.org/", note: "Tool & practice reference" },
      { name: "Surveillance Self-Defense", url: "https://ssd.eff.org/", note: "EFF's practical guide" }
    ]
  },
  {
    id: "toolset", label: "General toolset", code: "GL-12",
    tools: [
      { name: "CyberChef", url: "https://gchq.github.io/CyberChef/", note: "Data decode/encode/transform swiss-army knife" },
      { name: "Wayback Machine", url: "https://web.archive.org/", note: "Historical page snapshots" },
      { name: "archive.today", url: "https://archive.ph/", note: "Manual page archiving" },
      { name: "pywhat", url: "https://pypi.org/project/pywhat/", note: "Identify what a string is" },
      { name: "theHarvester", url: "https://pypi.org/project/theHarvester/", note: "Email/subdomain/name harvesting" }
    ]
  }
];
