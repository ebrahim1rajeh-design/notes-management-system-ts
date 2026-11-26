// MongoDB for VS Code Playground
// Open this file in VS Code with the "MongoDB for VS Code" extension
// connected to mongodb://127.0.0.1:27017 and click "Run All" or run individual blocks.

use('notes_management_db');

// 1. View all Users (including Admin)
db.getCollection('users').find({}, { _id: 0 });

// 2. View all NoteBooks
db.getCollection('notebooks').find({}, { _id: 0 });

// 3. View all Notes
db.getCollection('notes').find({}, { _id: 0 });

// 4. Join Notes with their Author (User)
db.getCollection('notes').aggregate([
  {
    $lookup: {
      from: 'users',
      localField: 'userId',
      foreignField: 'userId',
      as: 'authorDetails'
    }
  },
  {
    $project: {
      _id: 0,
      noteId: 1,
      title: 1,
      content: 1,
      notebookId: 1,
      authorName: { $arrayElemAt: ['$authorDetails.name', 0] }
    }
  }
]);
