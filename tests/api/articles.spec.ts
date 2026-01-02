import { ArticleResponseSchema, UserSchema } from "../../fixtures/api/schemas";
import { ArticleResponse } from "../../fixtures/api/types-guards";
import { test, expect } from "../../fixtures/pom/test-options";
import articleData from "../../test-data/articleData.json";

test.describe("API testing - CRUD operations for Article Page", () => {
  test(
    "Create/Read/Update/Delete an Article",
    { tag: "@API" },
    async ({ apiRequest }) => {
      await test.step("Verify create an Article", async () => {
        const login = await apiRequest({
          method: "POST",
          url: "api/users/login",
          baseUrl: process.env.API_URL,
          body: {
            user: {
              email: process.env.EMAIL!,
              password: process.env.PASSWORD!,
            },
          },
        });

        expect(login.status).toBe(200);
        const loginParsed = UserSchema.parse(login.body);
        const token = loginParsed.user.token;

        const created = await apiRequest<ArticleResponse>({
          method: "POST",
          url: "api/articles/",
          baseUrl: process.env.API_URL,
          headers: {
            Authorization: `Token ${token}`,
          },
          body: {
            article: articleData.create,
          },
        });

        expect(created.status).toBe(201);

        const createdParsed = ArticleResponseSchema.parse(created.body);
        const slug = createdParsed.article.slug;

        const read = await apiRequest<ArticleResponse>({
          method: "GET",
          url: `api/articles/${slug}`,
          baseUrl: process.env.API_URL,
        });

        expect(read.status).toBe(200);
        const readParsed = ArticleResponseSchema.parse(read.body);

        expect(readParsed.article.slug).toBe(slug);
        expect(readParsed.article.title).toBe(articleData.create.title);
        expect(readParsed.article.description).toBe(
          articleData.create.description
        );
        const update = await apiRequest<ArticleResponse>({
          method: "PUT",
          url: `api/articles/${slug}`,
          baseUrl: process.env.API_URL,
          headers: { Authorization: `Token ${token}` },
          body: { article: articleData.update },
        });
        expect(update.status).toBe(200);
        const updatedParsed = ArticleResponseSchema.parse(update.body);

        const updatedSlug = updatedParsed.article.slug;
        expect(updatedSlug).toBeTruthy();

        expect(updatedParsed.article.title).toBe(articleData.update.title);
        expect(updatedParsed.article.description).toBe(
          articleData.update.description
        );
        expect(updatedParsed.article.body).toBe(articleData.update.body);

        const readAfterUpdate = await apiRequest<ArticleResponse>({
          method: "GET",
          url: `api/articles/${updatedSlug}`,
          baseUrl: process.env.API_URL,
        });

        expect(readAfterUpdate.status).toBe(200);

        const readAfterUpdateParsed = ArticleResponseSchema.parse(
          readAfterUpdate.body
        );

        expect(readAfterUpdateParsed.article.title).toBe(
          articleData.update.title
        );
        expect(readAfterUpdateParsed.article.description).toBe(
          articleData.update.description
        );
        expect(readAfterUpdateParsed.article.body).toBe(
          articleData.update.body
        );

        const deleteArticle = await apiRequest({
          method: "DELETE",
          url: `api/articles/${updatedSlug}`,
          baseUrl: process.env.API_URL,
          headers: {
            Authorization: `Token ${token}`,
          },
        });
        expect(deleteArticle.status).toBe(204);

        const readAfterDelete = await apiRequest({
          method: "GET",
          url: `api/articles/${updatedSlug}`,
          baseUrl: process.env.API_URL,
        });
        expect(readAfterDelete.status).toBe(404);
      });
    }
  );
});
