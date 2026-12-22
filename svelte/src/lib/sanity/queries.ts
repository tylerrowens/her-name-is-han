import { defineQuery } from 'groq';

export const BLOG_POST_QUERY = defineQuery(`
    *[
        _type == "blogPost" &&
        slug.current == $slug
    ] [0] {
        _id,
        title,
        "slug": slug.current,
        author,
        publishedDate,
        "categories": coalesce(categories, []),

        mainMedia {
            mediaType,

            image {
                alt,
                crop,
                hotspot,
                asset-> {
                    _id,
                    url,
                    metadata {
                        dimensions
                    }
                }
            },

            video {
                asset-> {
                    _id,
                    assetId,
                    playbackId,
                    filename,
                    status,
                    "aspectRatio": data.aspect_ratio,
                    "duration": data.duration
                }
            }
        },

        featuredText,

        content[] {
            ...,

            _type == "postImage" => {
                media {
        mediaType,
        image {
            alt,
            crop,
            hotspot,
            asset-> {
                _id,
                url,
                metadata {
                    dimensions
                }
            }
        },
        video {
            asset-> {
                _id,
                assetId,
                playbackId,
                filename,
                status,
                "aspectRatio": data.aspect_ratio,
                "duration": data.duration
            }
        }
    }
},

            _type == "imageDiptych" => {
                image1 {
                    alt,
                    crop,
                    hotspot,
                    asset-> {
                        _id,
                        url,
                        metadata {
                            dimensions
                        }
                    }
                },
                image2 {
                    alt,
                    crop,
                    hotspot,
                    asset-> {
                        _id,
                        url,
                        metadata {
                            dimensions
                        }
                    }
                }
            }
        },

        credits,

        relatedStories[]-> {
            _id,
            title,
            "slug": slug.current,
            author,
            publishedDate,
            "categories": coalesce(categories, []),
            mainMedia {
                mediaType,

                image {
                    alt,
                    crop,
                    hotspot,
                    asset-> {
                        _id,
                        url,
                        metadata {
                        dimensions
                        }
                    }
                },

                video {
                    asset-> {
                        _id,
                        assetId,
                        playbackId,
                        filename,
                        status,
                        "aspectRatio": data.aspect_ratio,
                        "duration": data.duration
                    }
                }
            }
        
        }
    }
`);

export const BLOG_OVERVIEW_QUERY = defineQuery(`
    *[
        _type == "blogPost" &&
        defined(slug.current)
    ] | order(publishedDate desc) {
        _id,
        title,
        "slug": slug.current,
        author,
        publishedDate,
        "categories": coalesce(categories, []),

                mainMedia {
            mediaType,

            image {
                alt,
                crop,
                hotspot,
                asset-> {
                    _id,
                    url,
                    metadata {
                        dimensions
                    }
                }
            },

            video {
                asset-> {
                    _id,
                    assetId,
                    playbackId,
                    filename,
                    status,
                    "aspectRatio": data.aspect_ratio,
                    "duration": data.duration
                }
            }
        }
    }
`);

export const STORIES_PAGE_QUERY = defineQuery(`
    *[_type == "storiesPage" && _id == "storiesPage"][0] {
        _id,
        englishTitle,
        koreanTitle,
        topBanner {
            mediaType,

            image {
                alt,
                crop,
                hotspot,
                asset-> {
                    _id,
                    url,
                    metadata {
                        dimensions
                    }
                }
            },

            video {
                asset-> {
                    _id,
                    assetId,
                    playbackId,
                    filename,
                    status,
                    "aspectRatio": data.aspect_ratio,
                    "duration": data.duration
                }
            }

        },
        playlistCards[]{
	        _key,
          cardTitle,
          title,
          author,
          publishedDate,
	        backgroundColor,
	        textColor,
	        image,

          "gridArtwork": image {
            alt,
            crop,
            hotspot,
            asset-> {
             _id,
             url,
            metadata {
              dimensions
            }
          }
        },

        gridMedia {
          mediaType,
          image {
            alt,
            crop,
            hotspot,
            asset-> {
              _id,
              url,
              metadata {
                dimensions
              }
            }
          },
          video {
            asset-> {
              _id,
              assetId,
              playbackId,
              filename,
              status,
              "aspectRatio": data.aspect_ratio,
              "duration": data.duration
            }
          }
        },
	      spotifyUrl
      }
    }
`);

export const LOCATIONS_PAGE_QUERY = defineQuery(`
    *[_type == "location"] | order(_createdAt asc) {
        _id,
        name,
        "slug": slug.current,
        locationType,

        images[] {
            _key,
            alt,
            crop,
            hotspot,
            asset-> {
                _id,
                url,
                metadata {
                    dimensions
                }
            }
        },

        description,

        hours[] {
            _key,
            days,
            times,
        },

        address,
        mapsUrl,
        phone,
        reservationUrl,
        additionalInformation,
    }
`);

export const LOCATIONS_NAV_QUERY = defineQuery(`
    *[_type == "location"] | order(_createdAt asc) {
        _id,
        name,
        "slug": slug.current,
        locationType,
        "addressText": pt::text(address),
        mapsUrl,
    }
`);

export const NEWSLETTER_CARD_QUERY = defineQuery(`
  *[_type == "newsletterCard"][0]{
    headline,
    backgroundColor,
    textColor,
    image,
    heroVideo{
      asset->{playbackId, assetId}
    }
  }
`);

export const ABOUT_PAGE_QUERY = `*[_type == "aboutPage"][0]{
  _id,
  headline,
  story,
  cards[]{
    _key,
    _type,
    backgroundColor,
    textColor,

    _type == "fullQuoteCard" => {
      source,
      publishedDate,
      bigQuote,
      smallQuote,
      articleLink
    },

    _type == "simpleQuoteCard" => {
      quote,
      author,
      articleLink
    },

    _type == "dialogueCard" => {
      introText,
      entries[]{
        _key,
        name,
        quote
      },
      outroText
    }
  }
}`;

export const MENU_NAV_QUERY = defineQuery(`
*[_type == "location" && defined(slug.current)] | order(_createdAt asc) {
      _id,
      name,
      "slug": slug.current,
      "menus": (menus[]->)[_type == "menu" && defined(slug.current)]{
        _id,
        title,
        "slug": slug.current,
        backgroundColor,
        titleTextColor,
      }
    }
`);

export const RESERVATION_NAV_QUERY = defineQuery(`
  *[_type == "location" && defined(reservationUrl) && reservationUrl != ""] | order(_createdAt asc) {
      _id,
      name,
      reservationUrl,
      "menus": (menus[]->)[_type == "menu" && defined(slug.current)]{
        _id,
        title,
      }
  }
`);

export const MENU_PAGE_QUERY = defineQuery(`
    *[
      _type == "location" &&
      slug.current == $location
    ][0]{
      _id,
      name,
      "slug": slug.current,
  
      "menuMatchCount": count(
        (menus[]->)[
          _type == "menu" &&
          slug.current == $meal
        ]
      ),
  
      "menu": (menus[]->)[
        _type == "menu" &&
        slug.current == $meal
      ][0]{
        _id,
        title,
        "slug": slug.current,
        backgroundColor,
        titleTextColor,
  
        sections[]{
          _key,
          _type,
          title,
          koreanTitle,
  
          content[]{
            _key,
            _type,
            title,
            note,

            _type == "note" => {
                description
            },
  
            _type == "foodSection" => {
              items[]{
                _key,
                _type,
                title,
                koreantitle,
                description,
                price,
  
                addons[]{
                  _key,
                  _type,
                  title,
                  price
                }
              }
            },

            _type == "simpleDrinkSection" => {
             items[]{
               _key,
               _type,
               title,
              koreantitle,
              simpleInfo,
              singleServingPrice,
              pitcherPrice,
              }
            },
  
            _type == "wineSection" => {
              subsections[]{
                _key,
                _type,
                title,
  
                items[]{
                  _key,
                  _type,
                  title,
                  description,
                  glassPrice,
                  bottlePrice
                }
              }
            },
  
            images[]{
              _key,
              _type,
  
              _type == "menuImage" => {
                layout,
  
                image{
                  _type,
                  alt,
                  caption,
                  crop,
                  hotspot,
  
                  asset->{
                    _id,
                    _type,
                    url,
                    metadata{
                      dimensions,
                      lqip
                    }
                  }
                }
              },
  
              _type == "menuImageDiptych" => {
                leftImage{
                  _type,
                  alt,
                  caption,
                  crop,
                  hotspot,
  
                  asset->{
                    _id,
                    _type,
                    url,
                    metadata{
                      dimensions,
                      lqip
                    }
                  }
                },
  
                rightImage{
                  _type,
                  alt,
                  caption,
                  crop,
                  hotspot,
  
                  asset->{
                    _id,
                    _type,
                    url,
                    metadata{
                      dimensions,
                      lqip
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  `);

export const LOCATIONS_PAGE_INFO_QUERY = defineQuery(`
    *[_type == "locationsPage"][0]{
      info
    }
  `);

export const SITE_POLICIES_QUERY = defineQuery(`
    *[_id == "sitePolicies"][0]{
      privacyText,
      privacyUpdated,
      shippingText,
      shippingUpdated
    }
  `);
