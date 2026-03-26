/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("xxwlmompyc1mo2l")

  // remove
  collection.schema.removeField("vjtmr96c")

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

  return dao.saveCollection(collection)
}, (db) => {
  const dao = new Dao(db)
  const collection = dao.findCollectionByNameOrId("xxwlmompyc1mo2l")

  // add
  collection.schema.addField(new SchemaField({
    "system": false,
    "id": "vjtmr96c",
    "name": "image",
    "type": "url",
    "required": false,
    "presentable": false,
    "unique": false,
    "options": {
      "exceptDomains": null,
      "onlyDomains": null
    }
  }))

  // remove
  collection.schema.removeField("gtqgaqfb")

  return dao.saveCollection(collection)
})
