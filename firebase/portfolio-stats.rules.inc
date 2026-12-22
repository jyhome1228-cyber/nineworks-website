    // Portfolio statistics: administrator-entered historical totals, separate
    // from counters. Do not replace the existing live rules with this excerpt;
    // insert these matches/functions inside match /databases/{database}/documents.
    function nwStatsId(id) {
      return id.matches('^[a-z0-9][a-z0-9_-]{0,159}$');
    }
    function nwStatsReceipt(id) {
      return id.matches('^[a-f0-9]{64}$');
    }
    function nwStatsShape() {
      let d = request.resource.data;
      return d.keys().hasAll(['views','likes','lastKind','lastEvent','updatedAt'])
        && d.keys().hasOnly(['views','likes','lastKind','lastEvent','updatedAt'])
        && d.views is int && d.views >= 0 && d.views <= 1000000000
        && d.likes is int && d.likes >= 0 && d.likes <= 1000000000
        && d.lastKind in ['view','like']
        && nwStatsReceipt(d.lastEvent)
        && d.updatedAt == request.time;
    }
    function nwStatsNewEvent(workId) {
      let d = request.resource.data;
      let receipt = /databases/$(database)/documents/portfolioStats/$(workId)/events/$(d.lastEvent);
      return !exists(receipt)
        && getAfter(receipt).data.kind == d.lastKind
        && getAfter(receipt).data.createdAt == request.time;
    }
    match /portfolioStatSettings/{workId} {
      // Only numeric source totals and visibility flags, never private client data.
      allow get: if nwStatsId(workId);
      allow list, create, update, delete: if isAdmin();
    }
    match /portfolioStats/{workId} {
      allow get: if nwStatsId(workId);
      allow list: if isAdmin();
      allow create: if nwStatsId(workId) && nwStatsShape() && nwStatsNewEvent(workId)
        && ((request.resource.data.lastKind == 'view' && request.resource.data.views == 1 && request.resource.data.likes == 0)
          || (request.resource.data.lastKind == 'like' && request.resource.data.views == 0 && request.resource.data.likes == 1));
      allow update: if nwStatsId(workId) && nwStatsShape() && nwStatsNewEvent(workId)
        && ((request.resource.data.lastKind == 'view' && request.resource.data.views == resource.data.views + 1 && request.resource.data.likes == resource.data.likes)
          || (request.resource.data.lastKind == 'like' && request.resource.data.likes == resource.data.likes + 1 && request.resource.data.views == resource.data.views));
      allow delete: if isAdmin();
      match /events/{eventId} {
        allow get: if nwStatsId(workId) && nwStatsReceipt(eventId);
        allow list: if isAdmin();
        allow create: if nwStatsId(workId) && nwStatsReceipt(eventId)
          && request.resource.data.keys().hasAll(['kind','createdAt'])
          && request.resource.data.keys().hasOnly(['kind','createdAt'])
          && request.resource.data.kind in ['view','like']
          && request.resource.data.createdAt == request.time
          && getAfter(/databases/$(database)/documents/portfolioStats/$(workId)).data.lastEvent == eventId
          && getAfter(/databases/$(database)/documents/portfolioStats/$(workId)).data.lastKind == request.resource.data.kind
          && getAfter(/databases/$(database)/documents/portfolioStats/$(workId)).data.updatedAt == request.time;
        // Immutable receipts prevent replaying a recorded view or appreciation.
        allow update, delete: if isAdmin();
      }
    }
