/*
RegExr: Learn, Build, & Test RegEx
Copyright (C) 2017  gskinner.com, inc.

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

// this is just raw content for the Reference.
// right now all examples are executed in-browser, so they need to be compatible. Maybe swap to XRegExp at some point.
// TODO: rewrite to use multiline template literals?

let reference_content = {}, o = reference_content;
export default reference_content; 

o.label = "正则参考手册";
o.id = "reference";
o.search = true,
o.desc = "关于创建正则表达式可用的全部符号的说明。\n\t<p>双击列表中的条目可将其插入到表达式。</p>\n\t<p>点击示例旁的箭头可加载该示例。</p>";

o.kids = [
	{
	label: "字符类",
	id: "charclasses",
	desc: "字符类用于匹配某个特定集合中的字符。其中既有预定义的字符类，你也可以自定义集合。",
	kids: [
		
		{
		id:"set",
		label: "字符集",
		desc:"匹配集合中的任意一个字符。",
		example:["[aeiou]","glib jocks vex dwarves!"],
		token:"[ABC]"
		},
		{
		id:"setnot",
		label: "排除型字符集",
		desc:"匹配不在集合中的任意字符。",
		example:["[^aeiou]","glib jocks vex dwarves!"],
		token:"[^ABC]"
		},
		{
		id:"range",
		tip:"匹配范围从 {{getChar(prev)}} 到 {{getChar(next)}} 的字符（字符编码 {{prev.code}} 到 {{next.code}}）。{{getInsensitive()}}",
		example:["[g-s]","abcdefghijklmnopqrstuvwxyz"],
		desc: "匹配字符编码介于指定两个字符之间（含两端）的字符。",
		token:"[A-Z]"
		},
		{
		id:"posixcharclass",
		tip:"匹配 '{{value}}' 这个 POSIX 类中的任意字符。",
		label:"POSIX 类",
		desc:"匹配指定 POSIX 类中的任意字符。必须写在字符集内。例如 <code>[[:alnum:]$]</code> 会匹配字母数字字符以及 <code>$</code>。",
		ext:"<p>类别的完整列表请见 <a href='http://www.pcre.org/original/doc/html/pcrepattern.html'>PCRE 规范</a>。</p>",
		token:"[:alnum:]"
		},
		{
		id:"dot",
		tip:"匹配任意字符，{{getDotAll()}}。",
		desc:"匹配除换行符以外的任意字符。",
		ext:" 等价于 <code>[^\\n\\r]</code>。",
		example:[".", "glib jocks vex dwarves!"],
		token:"."
		},
		{
		id:"matchanyset",
		label:"匹配任意字符",
		desc:"一个可以匹配任意字符（包括换行）的字符集，无需开启 dotall 标志（<code>s</code>）。<p>另一种写法是 <code>[^]</code>，但并非所有浏览器都支持。</p>",
		example:["[\\s\\S]", "glib jocks vex dwarves!"],
		token:"[\\s\\S]"
		},
		{
		id:"unicodegrapheme",
		label:"Unicode 字形簇",
		desc:"匹配任意单个 Unicode 字形簇（即一个字符）。",
		ext:" 包括换行（无论是否开启 dotall 模式），以及由多个码点组成的字形簇。",
		token:"\\X"
		},
		{
		id:"word",
		desc:"匹配任意单词字符（字母、数字与下划线）。",
		ext:" 仅匹配低 ASCII 字符（不含带重音符号或非罗马字符）。等价于 <code>[A-Za-z0-9_]</code>",
		example:["\\w","bonjour, mon fr\u00E8re"],
		token:"\\w"
		},
		{
		id:"notword",
		label: "非单词字符",
		desc:"匹配任意非单词字符（字母、数字与下划线以外）。",
		ext:" 等价于 <code>[^A-Za-z0-9_]</code>",
		example:["\\W","bonjour, mon fr\u00E8re"],
		token:"\\W"
		},
		{
		id:"digit",
		desc:"匹配任意数字字符（0-9）。",
		ext:" 等价于 <code>[0-9]</code>。",
		example:["\\d","+1-(444)-555-1234"],
		token:"\\d"
		},
		{
		id:"notdigit",
		label: "非数字",
		desc:"匹配任意非数字字符（0-9 以外）。",
		ext:" 等价于 <code>[^0-9]</code>。",
		example:["\\D","+1-(444)-555-1234"],
		token:"\\D"
		},
		{
		id:"whitespace",
		desc:"匹配任意空白字符（空格、制表符、换行）。",
		example:["\\s", "glib jocks vex dwarves!"],
		token:"\\s"
		},
		{
		id:"notwhitespace",
		label: "非空白",
		desc:"匹配任意非空白字符（空格、制表符、换行以外）。",
		example:["\\S", "glib jocks vex dwarves!"],
		token:"\\S"
		},
		{
		id:"hwhitespace",
		label:"水平空白",
		desc:"匹配任意水平空白字符（空格、制表符）。",
		token:"\\h"
		},
		{
		id:"nothwhitespace",
		label: "非水平空白",
		desc:"匹配任意非水平空白字符（空格、制表符以外）。",
		token:"\\H"
		},
		{
		id:"vwhitespace",
		label:"垂直空白",
		desc:"匹配任意垂直空白字符（换行）。",
		token:"\\v"
		},
		{
		id:"notvwhitespace",
		label: "非垂直空白",
		desc:"匹配任意非垂直空白字符（换行以外）。",
		token:"\\V"
		},
		{
		id:"linebreak",
		label:"换行",
		desc:"匹配任意换行符，包括 CRLF 组合，以及单独的 CR / LF。",
		token:"\\R"
		},
		{
		id:"notlinebreak",
		label:"非换行",
		desc:"匹配任意非换行字符。",
		ext:" 类似点号（<code>.</code>），但不受 dotall 标志（<code>s</code>）影响。",
		token:"\\N"
		},
		{
		id:"unicodecat",
		tip:"匹配 '{{getUniCat()}}' 这个 Unicode 类别中的任意字符。",
		label:"Unicode 类别",
		desc:"匹配指定 Unicode 类别中的字符。例如 <code>\\p{Ll}</code> 会匹配任意小写字母。",
		ext:"<p>类别的完整列表请见 <a href='http://www.pcre.org/original/doc/html/pcrepattern.html'>PCRE 规范</a>。</p><p>该功能有多种写法：</p><p><code>\\p{L}</code> <code>\\pL</code></p>",
		token:"\\p{L}"
		},
		{
		id:"notunicodecat",
		tip:"匹配不在 '{{getUniCat()}}' 这个 Unicode 类别中的任意字符。",
		label:"非 Unicode 类别",
		desc:"匹配不在指定 Unicode 类别中的任意字符。",
		ext:"<p>类别的完整列表请见 <a href='http://www.pcre.org/original/doc/html/pcrepattern.html'>PCRE 规范</a>。</p><p>该功能有多种写法：</p><p><code>\\P{L}</code> <code>\\p{^L}</code> <code>\\PL</code></p>",
		token:"\\P{L}"
		},
		{
		id:"unicodescript",
		tip:"匹配 '{{value}}' 这个 Unicode 文字系统中的任意字符。",
		label:"Unicode 文字系统",
		desc:"匹配指定 Unicode 文字系统中的字符。例如 <code>\\p{Arabic}</code> 会匹配阿拉伯文字系统的字符。",
		ext:"<p>文字系统的完整列表请见 <a href='http://www.pcre.org/original/doc/html/pcrepattern.html'>PCRE 规范</a>。</p>",
		token:"\\p{Han}"
		},
		{
		id:"notunicodescript",
		tip:"匹配不在 '{{value}}' 这个 Unicode 文字系统中的任意字符。",
		label:"非 Unicode 文字系统",
		desc:"匹配不在指定 Unicode 文字系统中的任意字符。",
		ext:"<p>文字系统的完整列表请见 <a href='http://www.pcre.org/original/doc/html/pcrepattern.html'>PCRE 规范</a>。</p><p>该功能有多种写法：</p><p><code>\\P{Han}</code> <code>\\p{^Han}</code>",
		token:"\\P{Han}"
		}
	]
	},

	{
	label:"锚点",
	id:"anchors",
	desc:"锚点的独特之处在于它匹配的是字符串中的一个位置，而不是某个字符。",
	kids:[
		{
		id:"bos",
		label:"字符串开头",
		desc:"匹配字符串的开头。",
		ext:" 与 <code>^</code> 不同，它不受多行标志（<code>m</code>）影响。它匹配的是位置，不是字符。",
		token:"\\A"
		},
		{
		id:"eos",
		label:"字符串结尾",
		desc:"匹配字符串的结尾。",
		ext:" 与 <code>$</code> 不同，它不受多行标志（<code>m</code>）影响。它匹配的是位置，不是字符。",
		token:"\\Z"
		},
		{
		id:"abseos",
		label:"严格的字符串结尾",
		desc:"匹配字符串的结尾。与 <code>$</code> 或 <code>\\Z</code> 不同，它不允许结尾处有换行符。",
		ext:" 它不受多行标志（<code>m</code>）影响。它匹配的是位置，不是字符。",
		token:"\\z"
		},
		{
		id:"bof",
		label:"开头",
		desc:"匹配字符串的开头；若启用了多行标志（<code>m</code>），则匹配行首。",
		ext:" 它匹配的是位置，不是字符。",
		example:["^\\w+","she sells seashells"],
		token:"^"
		},
		{
		id:"eof",
		label:"结尾",
		desc:"匹配字符串的结尾；若启用了多行标志（<code>m</code>），则匹配行尾。",
		ext:" 它匹配的是位置，不是字符。",
		example:["\\w+$","she sells seashells"],
		token:"$"
		},
		{
		id:"wordboundary",
		label:"单词边界",
		desc:"匹配单词字符与非单词字符之间（或字符串起止处）的单词边界位置。",
		ext:" 参见单词字符类（<code>\w</code>）了解更多信息。",
		example:["s\\b","she sells seashells"],
		token:"\\b"
		},
		{
		id:"notwordboundary",
		label: "非单词边界",
		desc:"匹配任意不是单词边界的位置。",
		ext:" 它匹配的是位置，不是字符。",
		example:["s\\B","she sells seashells"],
		token:"\\B"
		},
		{
		id:"prevmatchend",
		label: "上一次匹配结束位置",
		desc:"匹配上一次匹配结束的位置。",
		ext:" 它匹配的是位置，不是字符。",
		token:"\\G"
		}
	]
	},
	
	{
	label: "转义字符",
	id:"escchars",
	desc: "转义序列可用来插入保留字符、特殊字符和 Unicode 字符。所有转义字符都以 <code>\\</code> 开头。",
	kids: [
		{
		id:"reservedchar",
		label:"保留字符",
		desc:"以下字符具有特殊含义，若要表示字面字符，需要在前面加 <code>\\</code>（反斜杠）：<p><code>{{getEscChars()}}</code></p><p>在字符集内，只有 <code>\\</code>、<code>-</code> 和 <code>]</code> 需要转义。</p>",
		example:["\\+","1 + 1 = 2"],
		token:"\\+",
		show:true
		},
		{
		id:"escoctal",
		label:"八进制转义",
		desc:"<code>\\000</code> 形式的八进制转义字符。",
		ext:" 数值必须小于 255（<code>\\377</code>）。", // PCRE profile adds to ext.
		example:["\\251","RegExr is \u00A92014"],
		token:"\\000"
		},
		{
		id:"eschexadecimal",
		label:"十六进制转义",
		desc:"<code>\\xFF</code> 形式的十六进制转义字符。",
		example:["\\xA9","RegExr is \u00A92014"],
		token:"\\xFF"
		},
		{
		id:"escunicodeu",
		label:"Unicode 转义",
		desc:"<code>\\uFFFF</code> 形式的 Unicode 转义字符",
		example:["\\u00A9","RegExr is \u00A92014"],
		token:"\\uFFFF"
		},
		{
		id:"escunicodeub",
		label:"扩展 Unicode 转义",
		desc:"<code>\\u{FFFF}</code> 形式的 Unicode 转义字符。",
		ext:" 支持任意位数的十六进制码点转义。<p>需要 Unicode 标志（<code>u</code>）。</p>",
		token:"\\u{FFFF}"
		},
		{
		id:"escunicodexb",
		label:"Unicode 转义",
		desc:"<code>\\x{FF}</code> 形式的 Unicode 转义字符。",
		token:"\\x{FF}"
		},
		{
		id:"esccontrolchar",
		label:"控制字符转义",
		desc:"<code>\\cZ</code> 形式的转义控制字符。",
		ext:" 范围从 <code>\\cA</code>（SOH，编码 1）到 <code>\\cZ</code>（SUB，编码 26）。<h1>示例：</h1><code>\\cI</code> 匹配 TAB（编码 9）。",
		token:"\\cI"
		},
		{
		id:"escsequence",
		label:"转义序列（字面量）",
		tip: "匹配字面字符串 '{{value}}'。",
		desc:"<code>\\Q</code> 与 <code>\\E</code> 之间的所有字符都被当作字面字符串处理。如果省略 <code>\\E</code>，则一直到表达式结尾。",
		ext:" 例如，表达式 <code>/\\Q(?.)\\E/</code> 会匹配字符串 <code>(?.)</code>。",
		token:"\\Q...\\E"
		}
	]
	},
	
	{
	label: "分组与引用",
	id:"groups",
	desc: "分组可以把一串符号组合在一起统一处理。捕获分组可以通过反向引用引用它，也可以在结果中单独访问。",
	kids: [
		{
		id:"group",
		label: "捕获分组",
		desc: "把多个符号组合在一起，并创建一个捕获分组，用于提取子串或进行反向引用。",
		example:["(ha)+","hahaha haa hah!"],
		token:"(ABC)"
		},
		{
		id:"namedgroup",
		label: "命名捕获分组",
		tip:"创建一个名为 '{{name}}' 的捕获分组。",
		desc:"创建一个可以通过指定名称引用的捕获分组。",
		ext:"<p>该功能有多种写法：</p><p><code>(?'name'ABC)</code> <code>(?P&lt;name>ABC)</code> <code>(?&lt;name>ABC)</code></p>",
		token:"(?<name>ABC)"
		},
		{
		id:"namedref",
		label:"命名引用",
		tip:"匹配名为 '{{group.name}}' 的捕获分组的结果。",
		desc:"匹配某个命名捕获分组的结果。",
		ext:"<p>该功能有多种写法：</p><p><code>\\k'name'</code> <code>\\k&lt;name></code> <code>\\k{name}</code> <code>\\g{name}</code> <code>(?P=name)</code></p>",
		token:"\\k'name'"
		},
		{
		id:"numref",
		label:"数字引用",
		tip:"匹配第 #{{group.num}} 个捕获分组的结果。",
		desc:"匹配某个捕获分组的结果。例如 <code>\\1</code> 匹配第一个捕获分组的结果，<code>\\3</code> 匹配第三个。",
		// PCRE adds relative and alternate syntaxes in ext
		example:["(\\w)a\\1","hah dad bad dab gag gab"],
		token:"\\1"
		},
		{
		id:"branchreset",
		label: "分支重置分组",
		desc:"定义共享相同分组编号的多个备选分组。",
		ext: "<p>例如在 <code>(?|(a)|(b))</code> 中，两个分组（a 和 b）都会被计为第 1 个分组。",
		token:"(?|(a)|(b))"
		},
		{
		id:"noncapgroup",
		label: "非捕获分组",
		desc:"把多个符号组合在一起，但不创建捕获分组。",
		example:["(?:ha)+","hahaha haa hah!"],
		token:"(?:ABC)"
		},
		{
		id:"atomic",
		label:"原子分组",
		desc:"不捕获的分组，一旦匹配成功就不再保留回溯位置。",
		ext:"<p>例如 <code>/(?>ab|a)b/</code> 会匹配 <code>abb</code>，但不会匹配 <code>ab</code>，因为一旦 <code>ab</code> 分支匹配成功，原子分组就阻止回溯去尝试 <code>a</code> 分支。</p>",
		token:"(?>ABC)"
		},
		{
		id:"define",
		desc:"用于定义命名分组，作为子程序使用，但不计入匹配结果。",
		ext:"<p>例如 <code>/A(?(DEFINE)(?'foo'Z))B\\g'foo'/</code> 会匹配 <code>ABZ</code>，因为 DEFINE 分组不计入匹配，只用于定义 <code>foo</code> 子程序，供后面用 <code>\\g'foo'</code> 引用。</p>",
		token:"(?(DEFINE)(?'foo'ABC))"
		},
		{
		id:"numsubroutine",
		label:"数字子程序",
		tip:"匹配第 #{{group.num}} 个捕获分组中的表达式。",
		desc:"匹配某个捕获分组中的表达式。与引用不同，引用匹配的是结果。例如 <code>/(a|b)\\g'1'/</code> 可以匹配 <code>ab</code>，因为表达式 <code>a|b</code> 会被重新执行。",
		ext:"<p>该功能有多种写法：<code>\\g&lt;1></code> <code>\\g'1'</code> <code>(?1)</code>。</p><p>也支持带 <code>+</code> 或 <code>-</code> 的相对编号。例如 <code>\\g<-1></code> 会匹配引用位置之前的分组。</p>",
		token:"\\g'1'"
		},
		{
		id:"namedsubroutine",
		label:"命名子程序",
		tip:"匹配名为 '{{group.name}}' 的捕获分组中的表达式。",
		desc:"匹配某个捕获分组中的表达式。与引用不同，引用匹配的是结果。",
		ext:"<p>该功能有多种写法：<code>\\g&lt;name></code> <code>\\g'name'</code> <code>(?&name)</code> <code>(?P>name)</code>。</p>",
		token:"\\g'name'"
		}
	]
	},
	
	{
	label: "环视",
	id:"lookaround",
	desc: "环视可以匹配主表达式之前（后顾）或之后（前瞻）的分组，但不把它计入结果。<p>负向环视指定在主表达式之前或之后不能匹配的分组。</p>",
	kids: [
		{
		id:"poslookahead",
		label: "正向前瞻",
		desc:"匹配主表达式之后的一个分组，但不计入结果。",
		example:["\\d(?=px)","1pt 2px 3em 4px"],
		token:"(?=ABC)"
		},
		{
		id:"neglookahead",
		label: "负向前瞻",
		desc:"指定在主表达式之后不能匹配的分组（如果匹配上，则结果被丢弃）。",
		example:["\\d(?!px)","1pt 2px 3em 4px"],
		token:"(?!ABC)"
		},
		{
		id:"poslookbehind",
		label: "正向后顾",
		desc:"匹配主表达式之前的一个分组，但不计入结果。",
		token:"(?<=ABC)"
		},
		{
		id:"neglookbehind",
		label: "负向后顾",
		desc:"指定在主表达式之前不能匹配的分组（如果匹配上，则结果被丢弃）。",
		token:"(?<!ABC)"
		},
		{
		id:"keepout",
		label:"排除已匹配内容",
		desc:"把目前已经匹配的文本排除在返回的匹配结果之外，相当于丢弃到这个位置为止的匹配。",
		ext:"例如 <code>/o\\Kbar/</code> 会在字符串 <code>foobar</code> 中匹配 <code>bar</code>",
		token:"\\K"
		}
	]
	},
	
	{
	label: "量词与分支",
	id:"quants",
	desc: "量词表示前面的符号必须匹配指定的次数。默认量词是贪婪的，会尽可能多地匹配字符。<hr/>分支相当于布尔“或”，匹配其中一条序列或另一条。",
	kids: [
		{
		id:"plus",
		desc:"匹配前面的符号 1 次或多次。",
		example:["b\\w+","b be bee beer beers"],
		token:"+"
		},
		{
		id:"star",
		desc:"匹配前面的符号 0 次或多次。",
		example:["b\\w*","b be bee beer beers"],
		token:"*"
		},
		{
		id:"quant",
		label:"量词",
		tip:"匹配前面的符号 {{getQuant()}}。",
		desc:"匹配前一个符号的指定次数。<code>{1,3}</code> 匹配 1 到 3 次，<code>{3}</code> 恰好匹配 3 次，<code>{3,}</code> 匹配 3 次或更多。",
		example:["b\\w{2,3}","b be bee beer beers"],
		token:"{1,3}"
		},
		{
		id:"opt",
		label:"可选",
		desc:"匹配前面的符号 0 次或 1 次，即让它变成可选的。",
		example: ["colou?r", "color colour"],
		token:"?"
		},
		{
		id:"lazy",
		tip:"让前面的量词变为{{getLazy()}}，匹配的字符{{getLazyFew()}}。",
		desc:"让前面的量词变为惰性，尽可能少地匹配字符。",
		ext:" 默认情况下量词是贪婪的，会尽可能多地匹配字符。",
		example:["b\\w+?","b be bee beer beers"],
		token:"?"
		},
		{
		id:"possessive",
		desc:"让前面的量词变为占有量词。它会尽可能多地匹配字符，并且不会把它们让给后面的符号。",
		ext:"<p>例如 <code>/.*a/</code> 会匹配 <code>aaa</code>，而 <code>/.*+a/</code> 不会，因为重复的点号会匹配并占有最后一个字符，不再让出来匹配 <code>a</code>。</p>",
		token:"+"
		},
		{
		id:"alt",
		label:"分支",
		desc:"相当于布尔“或”。匹配 <code>|</code> 之前或之后的表达式。",
		ext:"<p>它可以用在分组内，也可以作用于整个表达式。各个分支会按顺序依次尝试。</p>",
		example:["b(a|e|i)d","bad bud bod bed bid"],
		token:"|"
		}
	]
	},
	
	{
	label: "特殊",
	id:"other",
	desc: "不太好归入其他类别的符号。",
	kids: [
		{
		id:"comment",
		desc:"在表达式中插入注释，匹配时会被忽略。",
		token:"(?#foo)"
		},
		{
		id:"conditional",
		desc:"根据环视是否匹配，有条件地匹配两个选项之一。",
		ext:"<p>例如 <code>/(?(?=a)ab|..)/</code> 会匹配 <code>ab</code> 和 <code>zx</code>，但不会匹配 <code>ax</code>，因为如果第一个字符匹配条件 <code>a</code>，它就按 <code>ab</code> 这个模式来求值。</p><p>任何环视都可以作为条件。前瞻会从条件开始处继续匹配，后顾会从条件之后开始。</p>",
		token:"(?(?=A)B|C)"
		},
		{
		id:"conditionalgroup",
		label:"分组条件",
		desc:"根据分组 '{{name}}' 是否匹配，有条件地匹配两个选项之一。",
		ext:"<p>例如 <code>/(z)?(?(1)a|b)/</code> 会匹配 <code>za</code>，因为第一个捕获分组成功匹配了 <code>z</code>，于是条件语句去匹配第一个选项 <code>a</code>。</p><p>同一表达式也会单独匹配 <code>b</code>，因为第 1 个分组没有匹配，于是它改为尝试第二个选项 <code>b</code>。</p><p>可以用名称、编号或相对位置（如 <code>-1</code>）来引用分组。</p>",
		token:"(?(1)B|C)"
		},
		{
		id:"recursion",
		desc:"尝试在当前位置重新匹配整个表达式。",
		ext:"<p>例如 <code>/a(?R)?b/</code> 会匹配任意数量的 <code>a</code> 后跟相同数量的 <code>z</code>：完整匹配 <code>az</code> 或 <code>aaaazzzz</code>，但不会匹配 <code>azzz</code>。</p><p>该功能有多种写法：</p><p><code>(?R)</code> <code>(?0)</code> <code>\\g<0></code> <code>\\g'0'</code></p>",
		token:"(?R)"
		},
		{
		id:"mode",
		label:"模式修饰符",
		tip:"{{~getDesc()}}{{~getModes()}}",
		desc:"为表达式的剩余部分启用或禁用模式。",
		ext:"匹配模式通常对应表达式标志。例如 <code>(?i)</code> 会让表达式剩余部分不区分大小写。<p>可以同时指定多个修饰符，<code>-</code> 后面的修饰符会被禁用。例如 <code>(?im-s)</code> 会启用不区分大小写与多行模式，并禁用 dotall。</p><p>支持的修饰符：<code>i</code> - 不区分大小写，<code>s</code> - dotall，<code>m</code> - 多行，<code>x</code> - 自由间隔，<code>J</code> - 允许重名，<code>U</code> - 非贪婪。</p>",
		token:"(?i)"
		}
	]
	},

	{
	label: "替换",
	desc: "这些符号用于替换字符串中，插入匹配内容的不同部分。",
	target: "subst",
	id:"subst",
	kids: [
		{
		id:"subst_$&match",
		label: "匹配内容",
		desc:"插入匹配到的文本。",
		token:"$&"
		},
		{
		id:"subst_0match",
		label: "匹配内容",
		desc:"插入匹配到的文本。",
		ext:"<p>该功能有多种写法：</p><p><code>$0</code> <code>\\0</code> <code>\\{0}</code></p>",
		token:"$0"
		},
		{
		id:"subst_group",
		label: "捕获分组",
		tip:"插入第 #{{group.num}} 个捕获分组的结果。",
		desc:"插入指定捕获分组的结果。例如 <code>$3</code> 会插入第三个捕获分组。",
		// NOTE: javascript profile overrides this:
		ext:"<p>该功能有多种写法：</p><p><code>$1</code> <code>\\1</code> <code>\\{1}</code></p>",
		token:"$1"
		},
		{
		id:"subst_$before",
		label: "匹配之前的内容",
		desc:"插入源字符串中匹配之前的片段。",
		token:"$`"
		},
		{
		id:"subst_$after",
		label: "匹配之后的内容",
		desc:"插入源字符串中匹配之后的片段。",
		token:"$'"
		},
		{
		id:"subst_$esc",
		label: "转义的 $",
		desc:"插入美元符号（$）。",
		token:"$$"
		},
		{
		id: "subst_esc",
		label: "转义字符",
		token: "\\n",
		desc: "为方便起见，RegExr 的替换字符串支持这些转义字符：<code>\\n</code>、<code>\\r</code>、<code>\\t</code>、<code>\\\\</code>，以及 Unicode 转义 <code>\\uFFFF</code>。具体支持情况可能因你的部署环境而异。"
		}
	]
	},
	
	{
	id:"flags",
	label:"标志",
	tooltip:"表达式标志会改变表达式的解释方式。点击可编辑。",
	desc:"表达式标志会改变表达式的解释方式。标志写在表达式结尾的斜杠之后（例如 <code>/.+/igm</code>）。",
	target:"flags",
	kids: [
		{
		id:"caseinsensitive",
		label: "忽略大小写",
		desc:"让整个表达式不区分大小写。",
		ext:" 例如 <code>/aBc/i</code> 会匹配 <code>AbC</code>。",
		token:"i"
		},
		{
		id:"global",
		label: "全局搜索",
		tip: "保留上一次匹配的索引，以支持迭代搜索。",
		desc:"保留上一次匹配的索引，让后续搜索从上一处匹配的末尾开始。<p>没有全局标志时，后续搜索会返回同一个匹配。</p><hr/>为避免无限匹配错误，RegExr 在禁用全局标志时只搜索单个匹配。",
		token:"g"
		},
		{
		id:"multiline",
		tip:"起止锚点（<b>^</b>/<b>$</b>）会匹配一行的开头/结尾。",
		desc:"启用多行标志后，起止锚点（<code>^</code> 和 <code>$</code>）会匹配每一行的开头和结尾，而不是整个字符串的开头和结尾。<p>注意像 <code>/^[\\s\\S]+$/m</code> 这样的表达式可能返回跨多行的匹配，因为锚点会匹配<b>任意</b>行的开头/结尾。</p>",
		token:"m"
		},
		{
		id:"unicode",
		tip:"启用 <code>\\x{FFFFF}</code> 形式的 Unicode 转义。",
		desc:"启用 Unicode 标志后，可以使用 <code>\\x{FFFFF}</code> 形式的扩展 Unicode 转义。<p>它还会让其他转义更严格，使无法识别的转义（如 <code>\\j</code>）报错。</p>",
		token:"u"
		},
		{
		id:"sticky",
		desc:"表达式只会从它的 lastIndex 位置开始匹配；如果设置了全局（<code>g</code>）标志会被忽略。",
		ext:" 由于 RegExr 中每次搜索都是独立的，该标志对显示结果没有进一步影响。",
		token:"y"
		},
		{
		id:"dotall",
		desc:"点号（<code>.</code>）会匹配任意字符，包括换行。",
		token:"s"
		},
		{
		id:"extended",
		desc:"字面空白字符会被忽略，字符集内除外。",
		token:"x"
		},
		{
		id:"ungreedy",
		tip:"默认让量词变为非贪婪（惰性）。",
		desc:"默认让量词变为非贪婪（惰性）。后面跟 <code>?</code> 的量词会变回贪婪。",
		token:"U"
		}
	]
	}
];

// content that isn't included in the Reference menu item:
o.misc = {
	kids:[
		{
		id:"ignorews",
		label:"被忽略的空白",
		tip:"由于扩展（e<b>x</b>tended）标志或模式而被忽略的空白字符。"
		},
		{
		id:"extnumref", // alternative syntaxes.
		proxy:"numref"
		},
		{
		id:"char",
		label:"字符",
		tip:"匹配一个 {{getChar()}} 字符（字符编码 {{code}}）。{{getInsensitive()}}"
		},
		{
		id:"escchar",
		label:"转义字符",
		tip:"匹配一个 {{getChar()}} 字符（字符编码 {{code}}）。"
		},
		{
		id:"open",
		tip:"表示正则表达式的开始。"
		},
		{
		id:"close",
		tip:"表示正则表达式的结束，以及表达式标志的开始。"
		},
		{
		id:"condition",
		tip:"用于解析外层条件语句时要匹配的环视。详见参考手册中的“conditional”。"
		},
		{
		id:"conditionalelse",
		label:"条件否则",
		tip:"分隔条件语句中的“否则”部分。"
		},
		{
		id:"ERROR",
		tip:"表达式中的错误会用红色下划线标出。悬停在错误上可查看更多信息。"
		},
		{
		id:"PREG_INTERNAL_ERROR",
		tip:"PCRE 内部错误"
		},
		{
		id:"PREG_BACKTRACK_LIMIT_ERROR",
		tip:"回溯次数已达上限。"
		},
		{
		id:"PREG_RECURSION_LIMIT_ERROR",
		tip:"递归次数已达上限"
		},
		{
		id:"PREG_BAD_UTF8_ERROR",
		tip:"UTF-8 数据格式错误"
		},
		{
		id:"PREG_BAD_UTF8_OFFSET_ERROR",
		tip:"UTF-8 数据格式错误"
		}
	]
};

o.errors = {
	groupopen:"未闭合的左括号。",
	groupclose:"未匹配的右括号。",
	setopen:"未闭合的左方括号。",
	rangerev:"范围顺序颠倒：起始字符编码大于结束字符编码。",
	quanttarg:"量词的目标无效。",
	quantrev:"量词的最小值大于最大值。",
	esccharopen:"反斜杠悬空。",
	esccharbad:"无法识别或格式错误的转义字符。",
	unicodebad:"无法识别的 Unicode 类别或文字系统。",
	posixcharclassbad:"无法识别的 POSIX 字符类。",
	posixcharclassnoset:"POSIX 字符类必须写在字符集内。",
	notsupported:"当前正则引擎不支持“{{~getLabel()}}”功能。",
	fwdslash:"未转义的斜杠。把该表达式复制粘贴到代码中时可能会出问题。",
	esccharbad:"无效的转义序列。",
	servercomm:"与服务器通信时出错。",
	extraelse:"条件分组中多出了 else 分支。",
	unmatchedref:"引用了不存在的分组“{{name}}”。",
	modebad:"无法识别的模式标志“<code>{{errmode}}</code>”。",
	badname:"分组名称不能以数字开头。",
	dupname:"分组名称重复。",
	branchreseterr:"<b>分支重置。</b>结果没问题，但 RegExr 的解析器还不能正确给分支重置分组编号，敬请期待！",
	timeout:"表达式执行时间超过 250ms。", // TODO: can we couple this to the help content somehow?

	// warnings:
	jsfuture:"“{{~getLabel()}}”功能可能并非所有浏览器都支持。",
	infinite:"该表达式可能返回空匹配，在某些情况下可能无限匹配。", // TODO: can we couple this to the help content somehow?
};

/*
classes:
quant
set
special
ref
esc
anchor
charclass
group
comment
 */
