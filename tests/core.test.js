import {test} from 'node:test';import assert from 'node:assert/strict';import * as c from '../dist/core.js';
test('WCAG reference ratios and invalid colors',()=>{assert.equal(c.contrast('#000000','#ffffff'),21);assert.equal(c.contrast('#123456','#123456'),1);assert.equal(c.assess('#777777','#ffffff').normalAA,false);assert.throws(()=>c.rgb('red'));assert.ok(Math.abs(c.luminance('#ffffff')-1)<1e-9)});

test('failures near a WCAG threshold are never displayed at the threshold',()=>{
  const result=c.assess('#647b7d','#ffffff');
  assert.ok(result.ratio>4.495);
  assert.equal(result.normalAA,false);
  assert.equal(c.formatContrast(result.ratio),'4.49');
  assert.equal(c.formatContrast(4.5),'4.50');
});

test('foreground suggestions meet the target when achievable',()=>{
  assert.equal(c.suggestForeground('#777777','#ffffff',4.5),'#767676');
  assert.ok(c.contrast(c.suggestForeground('#333333','#121a1f',7),'#121a1f')>=7);
  assert.equal(c.suggestForeground('#123456','#ffffff',4.5),'#123456');
  assert.equal(c.suggestForeground('#777777','#777777',7),null);
});
