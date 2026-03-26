/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("xxwlmompyc1mo2l")

  // remove
  collection.schema.removeField("gtqgaqfb")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "fhw6bhqr",
    "name": "image",
    "type": "file",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "mimeTypes": [],
      "thumbs": [],
      "maxSelect": 1,
      "maxSize": 5242880,
      "protected": false
    }
  }))

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("xxwlmompyc1mo2l")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "gtqgaqfb",
    "name": "image",
    "type": "text",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "min": null,
      "max": null,
      "pattern": ""
    }
  }))

  // remove
  collection.schema.removeField("fhw6bhqr")

  return dao.saveCollection(collection)
})
