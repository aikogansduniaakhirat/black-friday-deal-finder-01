"""Build the offline snapshot only from the saved, explicit source offers."""
import json,pathlib,re
root=pathlib.Path(__file__).resolve().parents[1]
candidates=json.loads((root/'research/candidates.json').read_text())
# Candidate indices, category, illustration, original shopping note, caution when supported.
selection=[
(3,'Audio','buds','Noise cancellation for the daily commute.',None),
(40,'Kitchen','coffee','A compact start to your coffee ritual.',None),
(25,'Home & living','bonsai','A little green, with no watering required.',None),
(56,'TV & computing','tv','OLED for a smaller room. Check the 48-inch size.',None),
(14,'Kitchen','airfryer','A 5.5-quart drawer for weeknight dinners.',None),
(82,'Audio','headphones','Over-ear sound for your own quiet corner.',None),
(38,'Home & living','cleaner','A portable helper for everyday spills.',None),
(19,'Wearables','watch','GPS model, 40mm. Match the size before buying.',None),
(21,'TV & computing','charger','45W charging in a small wall plug.',None),
(35,'Gaming','controller','A Bluetooth controller with a charging dock.',None),
(113,'TV & computing','laptop','16GB RAM, 256GB SSD. Check app compatibility.',None),
(11,'Kitchen','espresso','An espresso upgrade, but not its best recent price.','TechRadar says it was $65 cheaper last week. Consider waiting.'),
(24,'Home & living','bulb','A dimmable bulb for your connected home.',None),
(23,'Personal care','care','Check the pack contents and suitability first.',None),
(36,'Audio','headphones','On-ear listening without the premium price.',None),
(37,'Gaming','controller','Carbon Black. A spare pad for a second player.','TechRadar reports a previous $38 price; this is not a record low.'),
(32,'Audio','buds','Wireless listening below $50. No lowest-price promise.','TechRadar says these have been $6 cheaper before.'),
(115,'TV & computing','laptop','Core 5, 8GB RAM, 256GB SSD. Best for lighter work.',None),
(8,'TV & computing','tv','65-inch mini-LED. Measure your space first.',None),
(43,'Home & living','robot','A robot vacuum with an auto-empty dock.',None),
(48,'Kitchen','coffee','K-Cup convenience with a 42oz reservoir.',None),
(5,'Audio','speaker','Small Bluetooth sound you can take along.',None),
(62,'TV & computing','tv','55-inch Frame Pro. An art-style TV alternative.',None),
(145,'Wearables','watch','AMOLED running watch with a dedicated run button.',None),
]
deals=[]
for n,(idx,category,art,note,caution) in enumerate(selection,1):
 d=candidates[idx]
 deal={k:d[k] for k in ('name','usual','price','store','url','source','checkedUTC')}
 deal.update(id=f'r{n:02}',category=category,art=art,note=note,currency='USD',verdict='compare' if caution else 'listed',reason=caution or 'Both prices are listed by TechRadar. No independent price-history evidence.',confidence='Publication evidence; retailer checkout not independently verified.')
 deals.append(deal)
 evidence={**deal,'sourceExcerpt':d['excerpt'],'retrieval':'Direct public HTML via urllib; raw capture in techradar.html; parsed text in techradar-readable.txt.','usualMeaning':'The source’s was/listed reference price, not a verified historical selling price.'}
 (root/'research'/f'{deal["id"]}-evidence.json').write_text(json.dumps(evidence,indent=2)+'\n')
(root/'app').mkdir(exist_ok=True)
(root/'app/data.js').write_text('// SPDX-License-Identifier: MIT\n// Audited public-source snapshot. See ../research/rXX-evidence.json.\nexport const deals = '+json.dumps(deals,indent=2)+';\n')
print(f'Curated {len(deals)} individually evidenced USD offers; {sum(d["verdict"]=="compare" for d in deals)} price-history cautions.')
