// cspell:ignore appwrite
import conf from '../conf/conf.js'
import { Client, ID, Databases, Storage, Query } from 'appwrite'

export class Service {
  client = new Client()
  databases
  bucket

  constructor() {
    this.client.setEndpoint(conf.appwriteUrl).setProject(conf.projectId)
    this.databases = new Databases(this.client)
    this.bucket = new Storage(this.client)
  }

  async createPost({ title, slug, content, featuredImage, status, userId }) {
    return this.databases.createDocument(
      conf.databaseId,
      conf.collectionId,
      ID.unique(),
      { title, slug, content, featuredImage, status, userId },
    )
  }

  async updatePosts(
    documentId,
    { title, content, featuredImage, status },
  ) {
    return this.databases.updateDocument(
      conf.databaseId,
      conf.collectionId,
      documentId,
      { title, content, featuredImage, status },
    )
  }

  async deletePosts(documentId) {
    await this.databases.deleteDocument(
      conf.databaseId,
      conf.collectionId,
      documentId,
    )
    return true
  }

  async getPost(documentId) {
    return this.databases.getDocument(
      conf.databaseId,
      conf.collectionId,
      documentId,
    )
  }

  async getPosts(queries = []) {
    const queryList = queries.length
      ? queries
      : [Query.equal('status', 'active')]
    return this.databases.listDocuments(
      conf.databaseId,
      conf.collectionId,
      queryList,
    )
  }

  async uploadFile(file) {
    return this.bucket.createFile(conf.bucketId, ID.unique(), file)
  }

  async deleteFile(fileId) {
    return this.bucket.deleteFile(conf.bucketId, fileId)
  }

  async getFilePreview(fileId) {
    return this.bucket.getFilePreview(conf.bucketId, fileId)
  }
}

const services = new Service()
export default services
