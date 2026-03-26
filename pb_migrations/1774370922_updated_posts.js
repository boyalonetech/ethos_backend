/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("bsh5wzaxkxvrvov")

  collection.name = "post"

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("bsh5wzaxkxvrvov")

  collection.name = "posts"

  return dao.saveCollection(collection)
})
