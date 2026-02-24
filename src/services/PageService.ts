// src/services/pageService.ts
import { client } from "@/lib/graphqlClient";

export async function getHomePageById(pageId: number) {
  const query = `
  query GetPageById($id: ID!) {
    page(id: $id, idType: DATABASE_ID) {
      id
      title
      slug
      date

      pagesHome {
        shopByCategories {
          fieldGroupName
          homeCategoryHeading
          homeCategorySubHeading
          selectCategoriesAcf {
            edges {
              node {
                id
                name
                description
                uri
                slug
              }
            }
          }
        }
        
        acfStickyBar {
        fieldGroupName
        acfStickyBarOption1 {
          target
          title
          url
        }
        acfStickyBarOption2 {
          target
          title
          url
        }
        acfStickyBarOption3 {
          target
          title
          url
        }
        acfStickyBarOption4 {
          target
          title
          url
        }
        acfStickyBarOption5 {
          target
          title
          url
        }
      }

        mainBannerSection {
          fieldGroupName
          homepageBannerBtnHeaterTitle
          homepageBannerBtnHeaterTitleUrl
          homepageBannerBtnShopTitle
          homepageBannerBtnShopTitleUrl
          homepageBannerSubTitle
          homepageBannerTitle
          homepageBannerImageUrl {
            node {
              id
              description
              sourceUrl
              mediaItemUrl
            }
          }
        }
        
        summerSaleSection {
        summerSaleContent
        summerSaleTitle
        summerSaleButton {
          target
          title
          url
        }
        summerSaleBackgroudImage {
          node {
            id
            mediaItemUrl
            sourceUrl
          }
        }
      }
      
      acfStickyBarUnderSummer {
        acfStickyBarUnderSummerOption1 {
          target
          title
          url
        }
        acfStickyBarUnderSummerOption2 {
          target
          title
          url
        }
        acfStickyBarUnderSummerOption3 {
          target
          title
          url
        }
        acfStickyBarUnderSummerOption4 {
          target
          title
          url
        }
        acfStickyBarUnderSummerOption5 {
          target
          title
          url
        }
      }

      blogHomeSection {
       blogReadMoreText
       blogReadMoreTextSec
       blogSectionTitle
      seeAllBlogs {
        target
        title
        url
      }
      blogFeaturedPost {
        edges {
          node {
            id
            slug
          }
        }
      }
      blogPostsList {
        edges {
          node {
            guid
            
          }
        }
      }
       fieldGroupName
     }
      
      saunaExperienceSection {
        saunaExperienceContent
        saunaExperienceTitle
        saunaExperienceBackgroudImage {
          node {
            id
            sourceUrl
            mediaItemUrl
          }
        }
        saunaExperienceButton {
          target
          title
          url
        }
      }

      homeSelectedCategoryVideos {
      forSlider
      linkForVideoCategory {
        target
        title
        url
      }
      realVideoUrls {
        node {
          id
          sourceUrl
          mediaItemUrl
        }
      }
      videoRealThumbnailImage {
        node {
          id
          sourceUrl
          mediaItemUrl
        }
      }
     }

        acfBestSelling {
          acfBestSellingBannerImg {
            node {
              id
              mediaItemUrl
              sourceUrl
            }
          }

          acfBestSellingBannerSubcontent
          acfBestSellingBannerTitle

          acfBestSellingProducts {
            edges {
              node {
                id
                slug
                contentTypeName
                link
                __typename
                uri
              }
            }
          }

          acfBestSellingSectionTitle
          acfNumberOfProducts
          autoPlaySwitch
          autoplaySpeed
          showArrows
          slidesPerView
        }
        dealsSection {
			  dealsSectionDescription
			  dealsSectionHeading
				bestSellingProductsList {
				  edges {
				    node {
				       id
							 slug
							 contentTypeName
							 link
							 __typename
							 uri
				    }
				  }
				}
			  fieldGroupName
			}
      }
    }
  }
`;

  const variables = { id: pageId };

  const data = await client.request(query, variables);
  return data.page;
}
