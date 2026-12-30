import React, {useEffect} from 'react'
import { Helmet } from 'react-helmet-async'
import BlogsHero from '../sections/BlogsHero'
import BlogList from '../sections/BlogList'

function Blogs() {

  useEffect(() => { window.scrollTo(0, 0) }, [])
  return (
    <div>
      <Helmet>
        <title>Paralegal Tips & Legal Guides | Anytime Legal Services Blog</title>
        <meta name="description" content="Browse paralegal guides and legal tips covering landlord & tenant disputes, small claims court, traffic tickets and notary services in Ontario." />
      </Helmet>
      <BlogsHero/>
      <BlogList/>
    </div>
  )
}

export default Blogs