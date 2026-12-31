		
		let datosSemarofo;
	
		/*-------------------switch semaforo--------------*/
		
		/*-----llamar json-----*/
		var UrlData = "data/data.json";

		/*----llamar data---**/
		$.getJSON( UrlData, function(datosS){

			var tarjetas  = $(".tarjeta_roja");

			if( $(window).width() > 600){

				if( tarjetas.length > 5){

				$(".controles_slider").css('display', 'none');
			
				}else{

				$(".controles_slider").css('display', 'block');

				}

			}

			/*----verificar cantidad de tarjetas----*/
			if($(window).width() > 600){

				if( tarjetas.length < 6){

				$(".btn-back, .btn-next").css('display', 'none');
				$(".slider_infinito_ltsx").css('width', 'auto');
				$(".slider_infinito_ltsx").css('margin', 'auto');

				}else{

					$(".btn-back, .btn-next").css('display', 'block');

					$(".slider_infinito_ltsx").css('width', '6000px');
					$(".slider_infinito_ltsx").css('margin', 'auto');
				}

			}else{

				$(".btn-back, .btn-next").css('display', 'none');
				$(".slider_infinito_ltsx").css('width', '94%');
				$(".slider_infinito_ltsx").css('width', '94%');
				$(".slider_infinito_ltsx").css('margin', '0px auto 22px auto');

			}
			/*----verificar cantidad de tarjetas----*/

			datosSemarofo = datosS;
			var contenedorTarjetas = $(".slider_infinito_ltsx");

			/*------barras-------*/
			if( $(window).width() > 600){

				$(".icono_seccion_infografia").attr('src', `${ datosSemarofo.rojo[0].iconoTitulo }`);
				$(".texto_grande").text( datosSemarofo.rojo[0].titulo );
				$(".texto_pequeno").html( datosSemarofo.rojo[0].titulo2  + `<span class="txt_detalle_inf">${ datosSemarofo.rojo[0].detalleTitulo }</span>` );
				$(".txt_detalle_inf").text( datosSemarofo.rojo[0].detalleTitulo );
				$(".txt_detalle_inf").text( datosSemarofo.rojo[0].detalleTitulo );
				$(".txt_porcentaje").text( datosSemarofo.rojo[0].variacion );
				$(".detalle_porentaje").text( datosSemarofo.rojo[0].textoVariacion );

				$(".barra_grafico1").css('height', `49.3%`);
				$(".barra_grafico2").css('height', `48.4%`);

				$(".cifra_de_barra1").text( datosSemarofo.rojo[0].porcentaje1.toString().replace(/\./g,'.') );
				$(".cifra_de_barra2").text( datosSemarofo.rojo[0].porcentaje2.toString().replace(/\./g,'.') );

				$(".enunciado_barra").text(  datosSemarofo.rojo[0].textoIndicadorUno );
				$(".enunciado_barra2").text( datosSemarofo.rojo[0].textoIndicadorDos );

				$(".texto_fuente").text( "Fuente: " + datosSemarofo.rojo[0].fuente  + " " );

			}else{

				$(".icono_seccion_infografia").attr('src', `${ datosSemarofo.rojo[0].iconoTitulo }`);
				$(".texto_grande").text( datosSemarofo.rojo[0].titulo );
				$(".texto_pequeno").html( datosSemarofo.rojo[0].titulo2  + `<span class="txt_detalle_inf">${ datosSemarofo.rojo[0].detalleTitulo }</span>` );
				$(".txt_detalle_inf").text( datosSemarofo.rojo[0].detalleTitulo );
				$(".txt_detalle_inf").text( datosSemarofo.rojo[0].detalleTitulo );
				$(".txt_porcentaje").text( datosSemarofo.rojo[0].variacion );

				$(".barra_grafico1").css('height', `${ datosSemarofo.rojo[0].porcentaje1 * 0.2 }`);
				$(".barra_grafico2").css('height', `${ datosSemarofo.rojo[0].porcentaje2 * 0.2 }`);

				$(".cifra_de_barra1").text( datosSemarofo.rojo[0].porcentaje1.toString().replace(/\./g,'.')  );
				$(".cifra_de_barra2").text( datosSemarofo.rojo[0].porcentaje2.toString().replace(/\./g,'.')  );

				$(".enunciado_barra").text(  datosSemarofo.rojo[0].textoIndicadorUno );
				$(".enunciado_barra2").text( datosSemarofo.rojo[0].textoIndicadorDos );

				$(".texto_fuente").text( "Fuente: " + datosSemarofo.rojo[0].fuente  + " " );
			}
			
			/*------barras-------*/

			console.log(datosSemarofo.rojo[0].titulo);

			for(i=0; i<datosSemarofo.rojo.length; i++){
			
				var html = `
							<div class="tarjeta_slider_z1 tarjeta_roja roja_${i}" id="${i}">
								<div class="base_detalle_tarjeta">
									<h3 class="titulo_tarjeta">${ datosSemarofo.rojo[i].titulo }</h3>
									<h3 class="titulo_tarjeta">${ datosSemarofo.rojo[i].titulo2 }</h3>

									<img src=`+datosSemarofo.rojo[i].iconoTitulo+` class="imagen_tarjeta" />
								</div>
							</div>`

				contenedorTarjetas.append(html);
				
			}
			
			/*-------tarjeta roja-------*/
			if( $(window).width() > 600 ){

				$(".roja_0").css('background-color', '#d1242a');
				$(".roja_0").css('border', 'none');
				$(`.roja_0`).css('background-color', 'inherit');

			}
			
			/*-----------tarjeta roja-------------*/
			for(i=0; i<datosSemarofo.naranja.length; i++){
					
					var html = `
							<div class="tarjeta_slider_z1 tarjeta_naranja naranja_${i}" id="${i}">
								<div class="base_detalle_tarjeta">
									<h3 class="titulo_tarjeta">${ datosSemarofo.naranja[i].titulo }</h3>
									<h3 class="titulo_tarjeta">${ datosSemarofo.naranja[i].titulo2 }</h3>

									<img src=`+datosSemarofo.naranja[i].iconoTitulo+` class="imagen_tarjeta" />
								</div>
							</div>`

				contenedorTarjetas.append(html);
			}

			for(i=0; i<datosSemarofo.verde.length; i++){
					
				var html = `
							<div class="tarjeta_slider_z1 tarjeta_verde verde_${i}" id="${i}">
								<div class="base_detalle_tarjeta">
									<h3 class="titulo_tarjeta">${ datosSemarofo.verde[i].titulo }</h3>
									<h3 class="titulo_tarjeta">${ datosSemarofo.verde[i].titulo2 }</h3>

									<img src=`+datosSemarofo.verde[i].iconoTitulo+` class="imagen_tarjeta" />
								</div>
							</div>`
			
				contenedorTarjetas.append(html);			

			}
			/*--------------------CLICK DE TARJETAS---------------------*/

			/*-----------roja-------------*/
			$(".tarjeta_roja").click(function(event) {

				var id = $(this).attr('id');
				console.log(id);

				if( $(window).width() < 650 ){

					$("body").css('overflow', 'hidden');

					$(".contenedor_fijo_semaforo").css('display', 'block');
					$(".contenedor_fijo_semaforo").css('background-color', '#d1242a');
				}
			
				/*----titulos------*/
				$(".base_texto").fadeOut(400, function() {
					$(".icono_seccion_infografia").attr('src', `${ datosSemarofo.rojo[id].iconoTitulo }`);
					$(".texto_grande").text( datosSemarofo.rojo[id].titulo );
					$(".texto_pequeno").html( datosSemarofo.rojo[id].titulo2  + `<span class="txt_detalle_inf">${ datosSemarofo.rojo[id].detalleTitulo }</span>` );
					$(".texto_grande").text( datosSemarofo.rojo[id].titulo );

				});

				$(".base_texto").fadeIn(400, function() {
					$(".texto_grande").text( datosSemarofo.rojo[id].titulo );
					$(".texto_pequeno").html( datosSemarofo.rojo[id].titulo2  + `<span class="txt_detalle_inf">${ datosSemarofo.rojo[id].detalleTitulo }</span>` );
					$(".texto_grande").text( datosSemarofo.rojo[id].titulo );

				});
				/*----titulos------*/

				/*---text porcentaje---*/
				$(".txt_porcentaje, .base_icono").fadeOut(400, function() {
					$(".txt_porcentaje").text( datosSemarofo.rojo[id].variacion );
				});

				$(".txt_porcentaje, .base_icono").fadeIn(400, function() {
					$(".txt_porcentaje").text( datosSemarofo.rojo[id].variacion );
				});
				/*---text porcentaje---*/

				/*---txt porcentaje--*/
				$(".detalle_porentaje").text( datosSemarofo.rojo[id].textoVariacion );

				$(".detalle_porentaje").fadeOut(400, function() {
					$(".detalle_porentaje").text( datosSemarofo.rojo[id].textoVariacion );
				});

				$(".detalle_porentaje").fadeIn(400, function() {
					$(".detalle_porentaje").text( datosSemarofo.rojo[id].textoVariacion );
				});
				/*---txt porcentaje--*/

				$(".enunciado_barra").text( datosSemarofo.rojo[id].textoIndicadorUno );
				$(".enunciado_barra2").text( datosSemarofo.rojo[id].textoIndicadorDos );

				$(".cifra_de_barra1").text( datosSemarofo.rojo[id].porcentaje1  + " " );	
				$(".cifra_de_barra2").text( datosSemarofo.rojo[id].porcentaje2  + " " );

				$(".texto_fuente").text( "Fuente: " + datosSemarofo.rojo[id].fuente  + " " );

				/*-------valores para quitar porcentajes--------*/
				let porcentaje1  =    datosSemarofo.rojo[id].porcentaje1;
				let porcentaje2  =    datosSemarofo.rojo[id].porcentaje2;

				/*------------MODIFICACIÓN OCTUBRE 1 2025----------------------*/

					//valor del json
					valor1 = porcentaje1;
					valor2 = porcentaje2;


					//obtener 2 primeras cifras
					function formatearPorcentaje(valor) {

					  let limpio = valor.toString().replace('.', '').replace(',', '').padEnd(4, '0');
					  let parteEntera = limpio.slice(0, 2);
					  let parteDecimal = limpio.slice(2, 3);
					  
					  return parteEntera + '.' + parteDecimal;
					
					}

					let valor1FINAL = formatearPorcentaje(valor1);
					let valor2FINAL = formatearPorcentaje(valor2);

					console.log(valor1FINAL);
					console.log(valor2FINAL);

					//convertir de string a numero
					let valorBarra1 = parseFloat( valor1FINAL.replace('', '') );
					let valorBarra2 = parseFloat( valor2FINAL.replace('', '') );

					/*-----obtenemos la variacion--------*/
					let variacion = datosSemarofo.rojo[id].variacion;
					let variacionFinal = parseFloat( variacion.replace('%', '').replace(',', '.').replace('-', '')  );

					console.log(variacionFinal)

					//----variacion de uso-----//
					let operacionConVariacion =  40 - (40  * (parseInt(variacionFinal)/100));
					
					console.log(operacionConVariacion)

					/*------barras-------*/
					$(".barra_grafico1").animate({height: `${   40 }%`}, 900);
					$(".barra_grafico2").animate({height: `${  operacionConVariacion  }%`}, 900);		

					$("p.enunciado_barra, .enunciado_barra.enunciado_barra2").css('bottom', '-36px');	
					/*------barras-------*/

				$(`.tarjeta_slider_z1`).css('background-color', '#d1242a');
				$(`.tarjeta_slider_z1`).css('border', 'none');
				$(`.tarjeta_slider_z1`).css('transform', 'translateY(0px)');

				/*------tarjetas------*/				
				$(this).css('transform', 'translateY(-15px)');
				$(".tarjeta_slider_z1").css('border', 'none');
				$(this).css('border', '1px solid #fe5b61');

				if($(window).width() > 600){

					$(this).css('background-color', 'inherit');
				}else{

				}

				/*------tarjetas------*/

			});

			/*------------naranja----------------*/

			$(".tarjeta_naranja").click(function(event) {
					
				var id = $(this).attr('id');
				console.log(id);

				if( $(window).width() < 650 ){
					$("body").css('overflow', 'hidden');

					$(".contenedor_fijo_semaforo").css('display', 'block');
					$(".contenedor_fijo_semaforo").css('background-color', '#fbb03b');
				}

				/*----titulos------*/
				$(".base_texto").fadeOut(400, function() {
					$(".icono_seccion_infografia").attr('src', `${ datosSemarofo.naranja[id].iconoTitulo }`);
					$(".texto_grande").text( datosSemarofo.naranja[id].titulo );
					$(".texto_pequeno").html( datosSemarofo.naranja[id].titulo2  + `<span class="txt_detalle_inf">${ datosSemarofo.naranja[id].detalleTitulo }</span>` );
					$(".texto_grande").text( datosSemarofo.naranja[id].titulo );

				});

				$(".base_texto").fadeIn(400, function() {
					$(".texto_grande").text( datosSemarofo.naranja[id].titulo );
					$(".texto_pequeno").html( datosSemarofo.naranja[id].titulo2  + `<span class="txt_detalle_inf">${ datosSemarofo.naranja[id].detalleTitulo }</span>` );
					$(".texto_grande").text( datosSemarofo.naranja[id].titulo );

				});
				/*----titulos------*/

				/*---text porcentaje---*/
				$(".txt_porcentaje, .base_icono").fadeOut(400, function() {
					$(".txt_porcentaje").text( datosSemarofo.naranja[id].variacion );
				});

				$(".txt_porcentaje, .base_icono").fadeIn(400, function() {
					$(".txt_porcentaje").text( datosSemarofo.naranja[id].variacion );
				});
				/*---text porcentaje---*/

				/*---txt porcentaje--*/
				$(".detalle_porentaje").text( datosSemarofo.naranja[id].textoVariacion );

				$(".detalle_porentaje").fadeOut(400, function() {
					$(".detalle_porentaje").text( datosSemarofo.naranja[id].textoVariacion );
				});

				$(".detalle_porentaje").fadeIn(400, function() {
					$(".detalle_porentaje").text( datosSemarofo.naranja[id].textoVariacion );
				});
				/*---txt porcentaje--*/

				$(".enunciado_barra").text( datosSemarofo.naranja[id].textoIndicadorUno );
				$(".enunciado_barra2").text( datosSemarofo.naranja[id].textoIndicadorDos );

				$(".cifra_de_barra1").text( datosSemarofo.naranja[id].porcentaje1  );
				$(".cifra_de_barra2").text( datosSemarofo.naranja[id].porcentaje2  );

				$(".texto_fuente").text( "Fuente: " + datosSemarofo.naranja[id].fuente  + " " );

					let porcentaje1_1  =    datosSemarofo.naranja[id].porcentaje1 ;
					let porcentaje2_2  =    datosSemarofo.naranja[id].porcentaje2 ;

					/*------------MODIFICACIÓN OCTUBRE 1 2025----------------------*/

					//valor del json
					valor1_NR = porcentaje1_1;
					valor2_NR = porcentaje2_2;

					//obtener 2 primeras cifras
					function formatearPorcentaje_NR(valor_NR) {

					  let limpio_NR        = valor_NR.toString().replace('.', '').replace(',', '').padEnd(4, '0');
					  let parteEntera_NR   = limpio_NR.slice(0, 2);
					  let parteDecimal_NR  = limpio_NR.slice(2, 3);
					  
					  return parteEntera_NR + '.' + parteDecimal_NR;
					
					}

					let valor1FINAL_NR = formatearPorcentaje_NR(valor1_NR);
					let valor2FINAL_NR = formatearPorcentaje_NR(valor2_NR);

					console.log(valor1FINAL_NR);
					console.log(valor2FINAL_NR);

					//convertir de string a numero
					let valorBarra1_NR = parseFloat( valor1FINAL_NR.replace('', '') );
					let valorBarra2_NR = parseFloat( valor2FINAL_NR.replace('', '') );

					/*-----obtenemos la variacion--------*/
					let variacion_NR = datosSemarofo.naranja[id].variacion;
					let variacionFinal_NR = parseFloat( variacion_NR.replace('%', '').replace(',', '.')  );

					console.log(variacionFinal_NR)

					//----variacion de uso-----//
					let operacionConVariacion_NR =  30 + (30  * (parseInt(variacionFinal_NR)/60));
					
					console.log( operacionConVariacion_NR )

					/*------barras-------*/
					$(".barra_grafico1").animate({height: `${   30}%` }, 900);
					$(".barra_grafico2").animate({height: `${   operacionConVariacion_NR  }%`}, 900);		

					$("p.enunciado_barra, .enunciado_barra.enunciado_barra2").css('bottom', '-36px');	
					/*------barras-------*/

				$(`.tarjeta_slider_z1`).css('background-color', '#fbb03b');
				$(`.tarjeta_slider_z1`).css('border', 'none');
				$(`.tarjeta_slider_z1`).css('transform', 'translateY(0px)');

				/*------tarjetas------*/				
				$(this).css('transform', 'translateY(-15px)');
				$(".tarjeta_slider_z1").css('border', 'none');
				$(this).css('border', '1px solid #ffc76f');

				if($(window).width() > 600){
					$(this).css('background-color', 'inherit');
				}else{
					
				}

				/*------tarjetas------*/

			});

			/*------verde------*/
			$(".tarjeta_verde").click(function(event) {

				var id = $(this).attr('id');
				console.log(id);

				if( $(window).width() < 650 ){
					$("body").css('overflow', 'hidden');

					$(".contenedor_fijo_semaforo").css('display', 'block');
					$(".contenedor_fijo_semaforo").css('background-color', '#008a54');
				}

					/*----titulos------*/
				$(".base_texto").fadeOut(400, function() {
					$(".icono_seccion_infografia").attr('src', `${ datosSemarofo.verde[id].iconoTitulo }`);
					$(".texto_grande").text( datosSemarofo.verde[id].titulo );
					$(".texto_pequeno").html( datosSemarofo.verde[id].titulo2  + `<span class="txt_detalle_inf">${ datosSemarofo.verde[id].detalleTitulo }</span>` );
					$(".texto_grande").text( datosSemarofo.verde[id].titulo );

				});

				$(".base_texto").fadeIn(400, function() {
					$(".texto_grande").text( datosSemarofo.verde[id].titulo );
					$(".texto_pequeno").html( datosSemarofo.verde[id].titulo2  + `<span class="txt_detalle_inf">${ datosSemarofo.verde[id].detalleTitulo }</span>` );
					$(".texto_grande").text( datosSemarofo.verde[id].titulo );

				});
				/*----titulos------*/

				/*---text porcentaje---*/
				$(".txt_porcentaje, .base_icono").fadeOut(400, function() {
					$(".txt_porcentaje").text( datosSemarofo.verde[id].variacion );
				});

				$(".txt_porcentaje, .base_icono").fadeIn(400, function() {
					$(".txt_porcentaje").text( datosSemarofo.verde[id].variacion );
				});
				/*---text porcentaje---*/

				/*---txt porcentaje--*/
				$(".detalle_porentaje").text( datosSemarofo.verde[id].textoVariacion );

				$(".detalle_porentaje").fadeOut(400, function() {
					$(".detalle_porentaje").text( datosSemarofo.verde[id].textoVariacion );
				});

				$(".detalle_porentaje").fadeIn(400, function() {
					$(".detalle_porentaje").text( datosSemarofo.verde[id].textoVariacion );
				});
				/*---txt porcentaje--*/

				$(".enunciado_barra").text( datosSemarofo.verde[id].textoIndicadorUno );
				$(".enunciado_barra2").text( datosSemarofo.verde[id].textoIndicadorDos );

				$(".cifra_de_barra1").text( datosSemarofo.verde[id].porcentaje1  );
				$(".cifra_de_barra2").text( datosSemarofo.verde[id].porcentaje2  );

				$(".texto_fuente").text( "Fuente: " + datosSemarofo.verde[id].fuente  + " " );

				let porcentaje1_3  =    datosSemarofo.verde[id].porcentaje1 ;
				let porcentaje2_3  =    datosSemarofo.verde[id].porcentaje2 ;

					/*------------MODIFICACIÓN OCTUBRE 1 2025----------------------*/

					//valor del json
					valor1_VR = porcentaje1_3;
					valor2_VR = porcentaje2_3;

					//obtener 2 primeras cifras
					function formatearPorcentaje_VR(valor_VR) {

					  let limpio_VR        = valor_VR.toString().replace('.', '').replace(',', '').padEnd(4, '0');
					  let parteEntera_VR   = limpio_VR.slice(0, 2);
					  let parteDecimal_VR  = limpio_VR.slice(2, 3);
					  
					  return parteEntera_VR + '.' + parteDecimal_VR;
					
					}

					let valor1FINAL_VR = formatearPorcentaje_VR(valor1_VR);
					let valor2FINAL_VR = formatearPorcentaje_VR(valor2_VR);

					console.log(valor1FINAL_VR);
					console.log(valor2FINAL_VR);

					if(valor1FINAL_VR == "91.9"){

						valor1FINAL_VR = "9,1"
					}

					//convertir de string a numero
					let valorBarra1_VR = parseFloat( valor1FINAL_VR.replace('', '') );
					let valorBarra2_VR = parseFloat( valor2FINAL_VR.replace('', '') );

					/*-----obtenemos la variacion--------*/
					let variacion_VR = datosSemarofo.verde[id].variacion;
					let variacionFinal_VR = parseFloat( variacion_VR.replace('%', '').replace(',', '.')  );

					//console.log(variacionFinal_VR)
					//console.log(valorBarra2_VR);

					//----variacion de uso-----//
					let operacionConVariacion_VR =  30 + (30  * (parseInt(variacionFinal_VR)/60));
					console.log( operacionConVariacion_VR )

					/*------barras-------*/
					$(".barra_grafico1").animate({height: `${   30 }%` }, 900);
					$(".barra_grafico2").animate({height: `${   operacionConVariacion_VR  }%`}, 900);		

					$("p.enunciado_barra, .enunciado_barra.enunciado_barra2").css('bottom', '-36px');	
					/*------barras-------*/

				$(`.tarjeta_slider_z1`).css('background-color', '#00a05b');
				$(`.tarjeta_slider_z1`).css('border', 'none');
				$(`.tarjeta_slider_z1`).css('transform', 'translateY(0px)');

				/*------tarjetas------*/				
				$(this).css('transform', 'translateY(-15px)');
				$(".tarjeta_slider_z1").css('border', 'none');
				$(this).css('border', '1px solid #0bd980');

				if($(window).width() > 600){
					$(this).css('background-color', 'inherit');
				}else{
					
				}

				/*------tarjetas------*/

			});
	
		/*------------------FIN CLICK DE TARJETAS---------------------*/

		/*--------------------CLICK SLIDER------------------*/
		var siguiente   = $(".btn-next");
		var atras       = $(".btn-back"); 
		var tarjetas2   = $(".tarjeta_slider_z1");
		var contenedor  = $(".slider_infinito_ltsx");

		var sumar = 0;
		$(siguiente).click(function(event) {

				if(sumar < tarjetas2.length){

					sumar = sumar + 1;
					console.log(sumar);

					contenedor.css('transform', `translate3d(-${ sumar * 180 }px, 0px, 0px)`);

				}
		});

		$(atras).click(function(event) {
			
			if(sumar > 0){

				sumar = sumar - 1;
				console.log(sumar);

				contenedor.css('transform', `translate3d(-${ sumar * 180 }px, 0px, 0px)`);
			}
			
		});

	});

/*----------------------------------------------------------SEMAFORO--------------------------------------------------*/
	
		/*-----------Rojo----------*/
		$(".base_1, .circulo_rojo").click(function(event) {

			var id = 0;

			//---------------barras de inicio--------------//
				$(".barra_grafico1").animate({height: `${   50.5    }%`}, 900);
				$(".barra_grafico2").animate({height: `${   49.7  }%`}, 900);

			$(".icono_seccion_infografia").attr('src', `${ datosSemarofo.rojo[0].iconoTitulo }`);
			$(".texto_grande").text( datosSemarofo.rojo[0].titulo );
			$(".texto_pequeno").html( datosSemarofo.rojo[0].titulo2  + `<span class="txt_detalle_inf">${ datosSemarofo.rojo[0].detalleTitulo }</span>` );
			$(".txt_detalle_inf").text( datosSemarofo.rojo[0].detalleTitulo );
			$(".txt_detalle_inf").text( datosSemarofo.rojo[0].detalleTitulo );
			$(".txt_porcentaje").text( datosSemarofo.rojo[0].variacion );
			$(".detalle_porentaje").text( datosSemarofo.rojo[0].textoVariacion );

			$(".barra_grafico1").css('height', `${ datosSemarofo.rojo[0].porcentaje1 * 2 }`);
			$(".barra_grafico2").css('height', `${ datosSemarofo.rojo[0].porcentaje2 * 2 }`);

			$(".cifra_de_barra1").text( datosSemarofo.rojo[0].porcentaje1.toString().replace(/\./g,'.') );
			$(".cifra_de_barra2").text( datosSemarofo.rojo[0].porcentaje2.toString().replace(/\./g,'.') );

			$(".enunciado_barra").text(  datosSemarofo.rojo[0].textoIndicadorUno );
			$(".enunciado_barra2").text( datosSemarofo.rojo[0].textoIndicadorDos );

			$(".texto_fuente").text( "Fuente: " + datosSemarofo.rojo[0].fuente  + " " );

			$(".roja_0").css({

				'background-color': 'inherit',
    			'border': '1px solid rgb(254, 91, 97)',
    			'transform': 'translateY(-15px)',
    			'display': 'flex'
			});

			$(".slider_infinito_ltsx").css('transform', 'translate3d(0px, 0px, 0px)');

			/*----valida si hay poquitas tarjetas---*/
			var tarjetas  = $(".tarjeta_roja");

			if($(window).width() > 600){

				if( tarjetas.length < 6){

				$(".btn-back, .btn-next").css('display', 'none');
				$(".slider_infinito_ltsx").css('width', 'auto');
				$(".slider_infinito_ltsx").css('margin', 'auto');

				}else{

					$(".btn-back, .btn-next").css('display', 'block');

					$(".slider_infinito_ltsx").css('width', '6000px');
					$(".slider_infinito_ltsx").css('margin', 'auto');
				}

			}else{

				$(".btn-back, .btn-next").css('display', 'none');
				$(".slider_infinito_ltsx").css('width', '94%');
				$(".slider_infinito_ltsx").css('width', '94%');
				$(".slider_infinito_ltsx").css('margin', '0px auto 22px auto');

			}
			
			/*----valida si hay poquitas tarjetas---*/

			/*-----ocultar tarjetas---*/
			$(".tarjeta_roja").css('display', 'flex');
			$(".tarjeta_naranja").css('display', 'none');
			$(".tarjeta_verde").css('display', 'none');

			/*----------rojo------*/
			$(".base_1, .circulo_rojo").css('opacity', '1');
			$(".circulo_rojo").animate({ 'left': '32px' }, 0400);
			/*----------rojo------*/
			
			/*----------amarillo------*/
			$(".base_2, .circulo_amarillo").css('opacity', '0.5');
			$(".circulo_amarillo").animate({ 'left': '3px' }, 0400);
			/*----------amarillo------*/

			/*----------verde------*/
			$(".base_3, .circulo_verde").css('opacity', '0.5');
			$(".circulo_verde").animate({ 'left': '3px' }, 0400);
			/*----------verde------*/

			if($(window).width() > 600){
				$(".contenedor_principal_semaforo").css('background-color', '#ac1921');
			}else{
				$(".contenedor_principal_semaforo").css('background-color', '#ac1921');
				
			}

			$(".tarjeta_slider_z1").css('background-color', '#ce2030');
			$(".cifra_de_barra1, .cifra_de_barra2").css('color', '#d0232a');

		});

		/*-----------naranja----------*/
		$(".base_2, .circulo_amarillo").click(function(event) {

			var id = 0;

			$(".barra_grafico1").animate({height: `${   40  }%`}, 900);
			$(".barra_grafico2").animate({height: `${   41  }%`}, 900);

			$(".icono_seccion_infografia").attr('src', `${ datosSemarofo.naranja[0].iconoTitulo }`);
			$(".texto_grande").text( datosSemarofo.naranja[0].titulo );
			$(".texto_pequeno").html( datosSemarofo.naranja[0].titulo2  + `<span class="txt_detalle_inf">${ datosSemarofo.rojo[0].detalleTitulo }</span>` );
			$(".txt_detalle_inf").text( datosSemarofo.naranja[0].detalleTitulo );
			$(".txt_detalle_inf").text( datosSemarofo.naranja[0].detalleTitulo );
			$(".txt_porcentaje").text( datosSemarofo.naranja[0].variacion );
			$(".detalle_porentaje").text( datosSemarofo.naranja[0].textoVariacion );


			$(".barra_grafico1").css('height', `${ datosSemarofo.naranja[0].porcentaje1 * 1.3 }`);
			$(".barra_grafico2").css('height', `${ datosSemarofo.naranja[0].porcentaje2 * 2.4 }`);

			$(".cifra_de_barra1").text( datosSemarofo.naranja[0].porcentaje1.toString().replace(/\./g,',') );
			$(".cifra_de_barra2").text( datosSemarofo.naranja[0].porcentaje2.toString().replace(/\./g,',') );

			//$(".cifra_de_barra1").text( datosSemarofo.naranja[0].porcentaje1 );
			//$(".cifra_de_barra2").text( datosSemarofo.naranja[0].porcentaje2 );

			$(".enunciado_barra").text(  datosSemarofo.naranja[0].textoIndicadorUno );
			$(".enunciado_barra2").text( datosSemarofo.naranja[0].textoIndicadorDos );

			$(".texto_fuente").text( "Fuente: " + datosSemarofo.naranja[0].fuente  + " " );


			$(".naranja_0").css({

				'background-color': 'inherit',
    			'border': '1px solid rgb(255 234 204)',
    			'transform': 'translateY(-15px)',
    			'display': 'flex'

			});

			$(".slider_infinito_ltsx").css('transform', 'translate3d(0px, 0px, 0px)');

			/*----valida si hay poquitas tarjetas---*/
			var tarjetas  = $(".tarjeta_naranja");

			if($(window).width() > 600){

				if( tarjetas.length < 6){

				$(".btn-back, .btn-next").css('display', 'none');
				$(".slider_infinito_ltsx").css('width', 'auto');
				$(".slider_infinito_ltsx").css('margin', 'auto');

				}else{

					$(".btn-back, .btn-next").css('display', 'block');

					$(".slider_infinito_ltsx").css('width', '6000px');
					$(".slider_infinito_ltsx").css('margin', 'auto');
				}

			}else{

				$(".btn-back, .btn-next").css('display', 'none');
				$(".slider_infinito_ltsx").css('width', '94%');
				$(".slider_infinito_ltsx").css('width', '94%');
				$(".slider_infinito_ltsx").css('margin', '0px auto 22px auto');
				

			}
			
			/*----valida si hay poquitas tarjetas---*/

			/*-----ocultar tarjetas---*/
			$(".tarjeta_roja").css('display', 'none');
			$(".tarjeta_naranja").css('display', 'flex');
			$(".tarjeta_verde").css('display', 'none');
		
			/*----------amarillo------*/
			$(".base_2, .circulo_amarillo").css('opacity', '1');
			$(".circulo_amarillo").animate({ 'left': '32px' }, 0400);
			/*----------amarillo------*/

			/*----------rojo------*/
			$(".base_1, .circulo_rojo").css('opacity', '0.5');
			$(".circulo_rojo").animate({ 'left': '3px' }, 0400);
			/*----------rojo------*/

			/*----------verde------*/
			$(".base_3, .circulo_verde").css('opacity', '0.5');
			$(".circulo_verde").animate({ 'left': '3px' }, 0400);
			/*----------verde------*/

			if($(window).width() > 600){
				$(".contenedor_principal_semaforo").css('background-color', '#e2a03f');
			}else{
				$(".contenedor_principal_semaforo").css('background-color', '#e2a03f');
				
			}

			$(".tarjeta_slider_z1").css('background-color', '#fbb03b');
			$(".cifra_de_barra1, .cifra_de_barra2").css('color', '#e2a03f');;

		});

		/*-----------verde----------*/
		$(".base_3, .circulo_verde").click(function(event) {

			var id = 0;

			if( $(window).width() > 650 ){

				$(".barra_grafico1").animate({height: `${   39   }%`}, 900);
				$(".barra_grafico2").animate({height: `${   41   }%`}, 900);

				$("p.enunciado_barra, .enunciado_barra.enunciado_barra2").css('bottom', '-55px');

			}else{

				$(".barra_grafico1").animate({height: `${   142.05   }`}, 900);
				$(".barra_grafico2").animate({height: `${   110.3   }`}, 900);
			}
			
			$(".icono_seccion_infografia").attr('src', `${ datosSemarofo.verde[0].iconoTitulo }`);
			$(".texto_grande").text( datosSemarofo.verde[0].titulo );
			$(".texto_pequeno").html( datosSemarofo.verde[0].titulo2  + `<span class="txt_detalle_inf">${ datosSemarofo.rojo[0].detalleTitulo }</span>` );
			$(".txt_detalle_inf").text( datosSemarofo.verde[0].detalleTitulo );
			$(".txt_detalle_inf").text( datosSemarofo.verde[0].detalleTitulo );
			$(".txt_porcentaje").text( datosSemarofo.verde[0].variacion );
			$(".detalle_porentaje").text( datosSemarofo.verde[0].textoVariacion );

			$(".barra_grafico1").css('height', `${ datosSemarofo.verde[0].porcentaje1 * 0.5 }`);
			$(".barra_grafico2").css('height', `${ datosSemarofo.verde[0].porcentaje2 * 0.5 }`);

			$(".cifra_de_barra1").text( datosSemarofo.verde[0].porcentaje1.toString().replace(/\./g,',') );
			$(".cifra_de_barra2").text( datosSemarofo.verde[0].porcentaje2.toString().replace(/\./g,',') );

			$(".enunciado_barra").text(  datosSemarofo.verde[0].textoIndicadorUno );
			$(".enunciado_barra2").text( datosSemarofo.verde[0].textoIndicadorDos );

			$(".texto_fuente").text( "Fuente: " + datosSemarofo.verde[0].fuente  + " " );

			$(".verde_0").css({

				'background-color': 'inherit',
    			'border': '1px solid rgb(86 237 178)',
    			'transform': 'translateY(-15px)',
    			'display': 'flex'
    			
			});

			$(".slider_infinito_ltsx").css('transform', 'translate3d(0px, 0px, 0px)');

			/*----valida si hay poquitas tarjetas---*/
			var tarjetas  = $(".tarjeta_verde");

			if($(window).width() > 600){

				if( tarjetas.length < 6){

				$(".btn-back, .btn-next").css('display', 'none');
				$(".slider_infinito_ltsx").css('width', 'auto');
				$(".slider_infinito_ltsx").css('margin', 'auto');

				}else{

					$(".btn-back, .btn-next").css('display', 'block');

					$(".slider_infinito_ltsx").css('width', '6000px');
					$(".slider_infinito_ltsx").css('margin', 'auto');
				}

			}else{

				$(".btn-back, .btn-next").css('display', 'none');
				$(".slider_infinito_ltsx").css('width', '94%');
				$(".slider_infinito_ltsx").css('width', '94%');
				$(".slider_infinito_ltsx").css('margin', '0px auto 22px auto');

			}
			
			/*----valida si hay poquitas tarjetas---*/

			$(".tarjeta_roja").css('display', 'none');
			$(".tarjeta_naranja").css('display', 'none');
			$(".tarjeta_verde").css('display', 'flex');

			/*----------rojo------*/
			$(".base_1, .circulo_rojo").css('opacity', '0.5');
			$(".circulo_rojo").animate({ 'left': '3px' }, 0400);
			/*----------rojo------*/

			/*----------amarillo------*/
			$(".base_2, .circulo_amarillo").css('opacity', '0.5');
			$(".circulo_amarillo").animate({ 'left': '3px' }, 0400);
			/*----------amarillo------*/

			/*----------verde------*/
			$(".base_3, .circulo_verde").css('opacity', '1');
			$(".circulo_verde").animate({ 'left': '32px' }, 0400);
			/*----------verde------*/

			if($(window).width() > 600){
				$(".contenedor_principal_semaforo").css('background-color', '#008a54');
			}else{
				$(".contenedor_principal_semaforo").css('background-color', '#008a54');
			
			}

			$(".tarjeta_slider_z1").css('background-color', '#00a05b');
			$(".cifra_de_barra1, .cifra_de_barra2").css('color', '#008a54');

		});

		$(".cerrar").click(function(event) {
			
			$(".contenedor_fijo_semaforo").css('display', 'none');
			$("body").css('overflow', 'scroll');

		});