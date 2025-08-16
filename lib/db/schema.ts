import {boolean, integer, pgTable ,text , timestamp, uuid,} from "drizzle-orm/pg-core"
import {relations} from "drizzle-orm"
// import { integer } from "drizzle-orm/gel-core"

export const files=pgTable("files",{
    id:uuid("id").defaultRandom().primaryKey(),
    //file and foldere info
    name:text("name").notNull(),
    path:text("path").notNull(), //document/pro
    size:integer("size").notNull(),
    type:text("type").notNull(),

    //storage info
    fileUrl:text("file_url").notNull() ,// url to access dile
    thumbnail:text("thumbnail_url"),
    
    //owenreship
    userId:text("user_id").notNull(),
    parentId:uuid("parent_id"), //parent folder id

    //file folder / flags
    isFolder:boolean("is_folder").default(false).notNull(),
    isStarred:boolean("is_starred").default(false).notNull(),
    isTrashed:boolean("is_trashed").default(false).notNull(),

    //timestamps
    createdAt:timestamp("created_at").defaultNow().notNull(),
    updatedAt:timestamp("updated_at").defaultNow().notNull(),

})

// parent means each file/folder can havee one parent dolder 
// childern means each folder can have many chlild fildes folder

export const fileRelations=relations(files,({one,many})=>({
    parent:one(files,{
        fields:[files.parentId],
        references:[files.id]
    }),

    //relatioshiip tp child
    children:many(files)
}))

//type definations
export const File =typeof files.$inferSelect
export const NewFile =typeof files.$inferInsert