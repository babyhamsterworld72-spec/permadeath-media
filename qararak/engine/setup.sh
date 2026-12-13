#!/bin/bash
# setup.sh N cover_t "A tag" "B tag"
cd "$(dirname "$0")";N=$1
sed "s/timing10/timing$N/;s#<script src=\"E10.js\"></script>#<script src=\"lib6.js\"></script><script src=\"E$N.js\"></script>#" ep10.html > ep$N.html
sed "s#<script src=\"E16.js\"></script><script>window.COVER={[^}]*}#<script src=\"E$N.js\"></script><script>window.COVER={t:$2,a:'$3',b:'$4'}#;s/timing16/timing$N/" cover16.html > cover$N.html
