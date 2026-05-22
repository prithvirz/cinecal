import sys, json
from graphify.detect import detect_incremental
from pathlib import Path

result = detect_incremental(Path('.'))
new_total = result.get('new_total', 0)
deleted = list(result.get('deleted_files', []))
print(json.dumps({'new_total': new_total, 'deleted': deleted}))
