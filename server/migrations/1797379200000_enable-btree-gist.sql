-- Up Migration
CREATE EXTENSION btree_gist;

-- Down Migration
DROP EXTENSION btree_gist;
