export const company = {
  name: "ProFinance",
  phone: "+1 (555) 123-4567",
  phoneHref: "tel:+15551234567",
  email: "info@profinance.example",
  supportEmail: "support@profinance.example",
  addressLines: ["123 Financial District", "New York, NY 10004"],
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Financial+District%2C+New+York%2C+NY+10004",
}

export const serviceNames = [
  "Tax Consultation",
  "Financial Auditing",
  "Payroll Management",
  "Bookkeeping",
  "Business Advisory",
]

export const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-")

export const contactLink = (service) => `/contact?service=${encodeURIComponent(service)}`
