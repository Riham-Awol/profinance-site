import { Link } from "react-router-dom"

export default function NotFound() {
  return (
    <section className="not-found">
      <h1>Page not found</h1>
      <p>
        That page doesn&apos;t exist. <Link to="/">Go back to the home page</Link>.
      </p>
    </section>
  )
}
