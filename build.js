import {context, build} from 'esbuild';
import https from 'https'
import http from 'http'
const envPlugin = { // 插件
    name:'env',
    setup(build){
        build.onResolve({filter:/^env$/},args =>{
            return {
                path: args.path,
                namespace: 'env-ns'
            }
        }) // resolve钩子 用于解析路径
        build.onLoad({filter:/.*/,namespace: 'env-ns'},args=>{
            return {
                contents:JSON.stringify(process.env),
                loader:'json'
            } 
        }) //用于内容加载
        build.onStart(()=>{
            console.log('start')
        })
        build.onEnd((result)=>{
            console.log('end')
            console.log(result)
        })
    }
}

const httpPlugin = {
    name:'esbuild:http',
    async setup(build){

        build.onResolve({filter:/^https?:\/\//},args =>{
            return {
                path: args.path,
                namespace: 'http-url'
            }
        }) // resolve钩子 用于解析路径
        build.onLoad({filter:/.*/,namespace: 'http-url'},async args=>{
            let content = await new Promise((resolve,reject)=>{
                function fetch(url){
                    console.log(`Downloading: ${url}`)
                    let lib = url.startsWith('https')? https:http
                    let req = lib.get(url,(res)=>{
                        if([301,302,307].includes(res.statusCode)){
                            fetch(new URL(res.headers.location,url).toString())
                            req.abort()
                        }else {
                            let chunked = []
                            res.on("data",chunke=>chunked.push(chunke))
                            res.on('end',()=>resolve(Buffer.concat(chunked)))
                        }
                    })
                }
                fetch(args.path)
            })
            console.log(content)
            return {
                contents:content,
            } 
        }) //用于内容加载
            build.onResolve({filter:/.*/,namespace: 'http-url'},args =>{
               const url = new URL(args.path, args.importer).toString();
               console.log(url,'xxxxxxxxx')
            return {
                path: url,
                namespace: 'http-url'
            }
        }) // resolve钩子 用于解析路径
    }
}
async function runBuild() {
      const ctx = await build({
    absWorkingDir: process.cwd(),
    entryPoints: ['./src/index.jsx'],
    outdir: './dir',
    bundle: true,
    format: 'esm',
    external: [],
    splitting: true, // 自动拆包
    sourcemap: true,
    metafile: true,
    minify: false,
    write: true,
    loader: {
      '.png': 'base64'
    },
    plugins:[httpPlugin]
  });
  console.log(ctx);
  

//   // 1. 创建上下文
//   const ctx = await context({
//     absWorkingDir: process.cwd(),
//     entryPoints: ['./src/index.jsx'],
//     outdir: './dir',
//     bundle: true,
//     format: 'esm',
//     external: [],
//     splitting: true, // 自动拆包
//     sourcemap: true,
//     metafile: true,
//     minify: false,
//     write: true,
//     loader: {
//       '.png': 'base64'
//     },
//     plugins:[envPlugin]
//   });

//   // 2. 启动服务器（新版 API）
//   const { host, port } = await ctx.serve({
//     port: 8000,
//     servedir: './dir', // 注意是 servedir，不是 serverdir
//   });

//   console.log(`Server running at http://${host}:${port}`);
}

runBuild();
