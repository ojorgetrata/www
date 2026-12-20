const redirects = async () => {
  const internetExplorerRedirect = {
    destination: '/ie-incompatible.html',
    has: [
      {
        type: 'header',
        key: 'user-agent',
        value: '(.*Trident.*)', // all ie browsers
      },
    ],
    permanent: false,
    source: '/:path((?!ie-incompatible.html$).*)', // all pages except the incompatibility page
  }

  const postsRedirect = {
    destination: '/resources',
    permanent: true,
    source: '/posts',
  }

  const postRedirect = {
    destination: '/resources/:slug',
    permanent: true,
    source: '/posts/:slug',
  }

  const postPageRedirect = {
    destination: '/resources/page/:pageNumber',
    permanent: true,
    source: '/posts/page/:pageNumber',
  }

  const redirects = [internetExplorerRedirect, postsRedirect, postRedirect, postPageRedirect]

  return redirects
}

export default redirects
