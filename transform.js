import { transform, transformSync } from "esbuild";

async function runTransform() {
    const content = await transform(
        'const isNull = (str:string):boolean => str.length > 0',
    {
        sourcemap:true,
        loader: 'tsx',
    })
    console.log(content);
    
}

runTransform()

//{
//   warnings: [],
//   code: 'const isNull = (str) => str.length > 0;\n',
//   map: '{\n' +
//     '  "version": 3,\n' +
//     '  "sources": ["<stdin>"],\n' +
//     '  "sourcesContent": ["const isNull = (str:string):boolean => str.length > 0"],\n' +
//     '  "mappings": "AAAA,MAAM,SAAS,CAAC,QAAuB,IAAI,SAAS;",\n' +
//     '  "names": []\n' +
//     '}\n',
//   mangleCache: undefined,
//   legalComments: undefined
// }