import React, { useState } from 'react';
import { MapPin, Info, ShieldAlert } from 'lucide-react'; import { DetailFold } from './DetailFold';

interface TerritorialMapSvgProps {
  compact?: boolean;
}

type Zona = 'oaxaca' | 'chiapas' | 'mesoamerica';
type Vista = 'territorio' | 'indicadores';
type Indicador = 'pobreza' | 'extrema' | 'inseguridad';

/* Contornos reales simplificados (viewBox 0 0 640 360; marco lon -102.4 a -88.8, lat 13.3 a 20.1).
   Fuente: Natural Earth 10m vía nvkelso/natural-earth-vector —
   https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_1_states_provinces.geojson (estados MX)
   https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson (Guatemala y países vecinos)
   Proyección equirectangular con corrección cos(latitud central 16.7°); simplificación Douglas-Peucker
   (0.012° Oaxaca/Chiapas/fronteras, 0.014° Guatemala, 0.02° contexto). Capitales: Oaxaca de Juárez
   (-96.726, 17.073) y Tuxtla Gutiérrez (-93.116, 16.752). Sin marcadores de comunidades: están por confirmar. */
const OAXACA_D = 'M389.9,211.6L376.8,205.7L361.3,204.6L361.8,203.1L367.7,200.5L368.0,198.4L363.8,196.5L358.0,201.7L357.3,199.7L358.9,198.3L357.0,194.6L355.2,193.3L353.9,193.5L349.4,198.4L346.7,198.4L346.9,199.2L345.2,201.2L352.8,202.0L356.0,200.4L356.3,201.1L354.9,201.8L351.5,202.4L357.4,202.7L358.8,203.3L359.2,204.6L353.1,204.0L341.2,205.2L341.2,206.1L337.3,206.6L334.8,209.3L331.6,210.5L330.4,212.1L330.7,213.0L328.2,214.4L327.8,215.6L321.3,216.5L317.1,218.7L312.7,219.3L311.6,220.6L303.1,222.8L295.7,226.1L295.3,227.3L290.0,230.0L280.9,229.3L278.3,231.1L275.0,231.1L269.1,228.7L261.4,227.5L257.4,225.1L253.1,223.9L251.2,221.3L241.6,217.5L217.8,215.4L199.0,204.1L203.2,205.1L203.8,204.5L181.0,198.9L182.6,197.2L188.6,196.1L190.9,194.3L192.2,191.4L190.8,187.5L192.6,186.0L196.1,185.8L196.7,184.0L195.8,179.9L199.5,179.7L203.4,176.7L204.3,170.2L207.0,164.5L200.0,154.7L196.3,154.3L194.2,150.8L191.8,149.7L191.8,142.4L189.5,139.3L190.0,136.3L188.8,133.8L191.6,123.1L190.7,121.4L192.5,119.9L195.6,120.4L198.9,115.3L200.0,114.8L210.6,114.4L213.0,120.2L216.7,118.9L219.6,115.4L219.0,113.4L215.8,110.2L215.9,108.5L220.0,101.3L225.6,98.4L224.0,107.8L228.5,110.9L229.1,113.6L231.5,116.9L234.0,116.6L237.4,110.7L242.2,107.8L245.3,107.5L254.4,110.1L259.1,104.6L264.0,102.2L266.9,96.0L270.9,91.3L271.2,88.1L269.9,83.3L274.7,87.0L281.8,89.6L284.4,97.1L288.9,101.4L290.4,106.3L293.2,107.0L293.6,108.8L296.0,109.1L297.3,107.7L302.8,108.0L308.8,110.2L311.7,116.4L309.6,120.7L306.2,124.8L305.5,128.1L311.3,139.6L314.0,140.6L317.1,139.4L320.0,139.8L328.0,134.0L331.1,133.8L331.5,132.8L333.7,132.2L335.2,130.1L336.8,130.7L336.9,129.4L338.4,129.3L338.6,133.4L336.8,134.4L336.2,136.6L344.7,146.0L348.3,147.6L349.6,153.6L351.1,154.6L401.3,157.9L401.5,164.7L400.3,164.4L399.8,165.2L399.5,171.1L393.3,175.1L393.4,182.8L389.4,189.4L393.4,199.5L392.5,205.3L391.4,207.1L389.8,205.6L389.3,203.5L384.7,204.4L382.7,203.8L377.5,199.9L375.7,200.0L375.7,202.4L374.8,202.3L375.8,202.9L374.7,203.4L379.0,206.4L381.5,207.5L382.8,207.1L379.2,205.5L385.0,206.5L387.3,207.8L386.7,208.5L390.9,209.5L389.9,211.6Z';
const CHIAPAS_D = 'M516.1,152.8L515.6,153.6L518.9,154.8L519.3,155.9L523.3,156.4L524.3,159.2L525.7,159.7L528.4,163.9L530.5,164.1L533.9,169.8L536.8,171.4L537.1,170.1L538.6,170.2L537.9,171.4L540.3,173.3L545.4,174.5L545.9,175.7L548.9,177.7L552.1,182.3L552.8,184.1L552.1,185.6L553.7,185.3L553.0,188.4L554.7,189.5L553.7,190.6L557.9,190.3L558.5,191.8L560.1,191.4L561.1,193.2L564.9,193.8L565.7,196.3L563.8,196.4L564.5,198.1L562.6,199.2L564.0,200.2L563.1,200.1L563.4,201.4L561.9,201.7L563.1,202.8L562.0,203.5L561.8,205.1L563.5,206.4L562.4,206.8L563.0,207.7L561.9,208.7L562.1,209.5L563.1,209.1L562.4,210.5L560.7,210.9L501.7,211.4L479.5,250.2L479.8,251.9L485.9,259.9L484.5,262.6L482.2,263.7L482.1,268.4L480.4,271.6L481.8,279.1L478.8,285.7L477.6,285.6L449.9,255.6L449.9,254.6L452.7,255.7L454.7,259.0L453.3,255.1L449.9,254.2L449.2,253.3L449.6,254.2L448.8,254.1L443.1,250.5L433.0,239.4L411.5,222.3L398.0,213.9L401.0,214.1L402.2,213.2L400.1,210.0L391.4,207.1L393.1,203.8L393.4,199.5L389.4,189.4L393.4,182.8L393.3,175.1L399.5,171.1L399.8,165.2L400.3,164.4L401.5,164.7L401.3,157.9L413.2,149.7L418.3,138.4L422.9,133.9L427.6,117.9L429.6,116.4L433.6,117.4L438.2,121.0L439.8,121.3L442.5,119.4L442.8,124.6L441.8,130.5L443.1,138.6L446.6,139.4L450.4,145.5L453.9,147.4L456.7,146.4L468.7,135.4L471.4,134.6L472.1,131.0L473.2,130.2L479.2,128.5L482.4,126.6L485.6,126.6L486.6,125.8L485.8,124.3L489.6,120.8L491.6,120.9L492.1,123.3L493.4,121.6L496.0,122.3L497.9,121.8L499.6,124.0L500.0,127.2L499.1,129.5L503.6,130.2L505.1,133.3L506.1,139.5L512.9,142.5L513.3,145.5L516.5,146.3L518.2,148.9L516.0,150.4L516.1,152.8Z';
const GUATEMALA_D = 'M613.6,292.2L611.9,291.7L611.9,290.8L610.3,292.1L606.9,292.0L605.1,293.9L604.5,292.5L603.1,292.9L603.5,295.3L602.4,296.5L604.3,297.8L605.9,301.3L598.1,304.3L595.2,309.0L595.4,310.8L591.3,309.8L582.4,315.8L578.5,320.3L578.9,325.9L556.2,316.9L550.2,316.1L534.4,316.9L521.6,314.8L510.5,309.8L500.6,303.8L477.8,285.8L479.6,284.6L481.8,279.1L480.4,271.6L482.1,268.4L482.2,263.7L484.5,262.6L485.9,259.9L479.5,250.2L501.7,211.4L560.7,210.9L562.9,209.5L561.9,208.7L563.5,206.4L561.6,204.2L563.1,202.8L561.9,201.7L563.4,201.4L563.1,200.1L564.0,200.2L562.6,199.2L564.5,198.1L563.8,196.4L565.7,196.3L564.9,193.8L561.1,193.2L560.1,191.4L558.5,191.8L557.9,190.3L553.7,190.6L554.7,189.5L553.0,188.4L553.7,185.3L552.1,185.6L552.1,182.3L548.9,177.7L545.9,175.7L546.0,174.8L540.3,173.3L537.9,171.4L538.6,170.2L537.1,170.1L536.8,171.4L533.9,169.8L530.5,164.1L528.4,163.9L525.7,159.7L524.3,159.2L523.3,156.4L519.3,155.9L518.9,154.8L515.6,153.6L516.2,152.7L536.8,152.9L537.3,125.4L623.0,125.3L623.6,163.5L619.5,219.6L628.7,219.2L632.9,220.3L634.6,219.6L636.9,221.3L640.0,221.2L640.0,250.2L631.8,256.6L624.0,259.8L622.5,261.4L621.7,263.7L622.6,265.9L619.7,271.0L623.8,277.9L623.0,284.1L619.0,284.5L613.9,289.3L613.6,292.2Z';
const CONTEXTO_D = 'M181.0,198.8L170.5,187.1L164.4,188.1L142.4,181.6L128.8,180.1L119.6,175.3L120.7,175.0L118.7,174.3L119.6,172.6L117.0,173.8L113.3,169.7L63.1,152.3L63.3,150.4L57.3,145.0L44.4,139.4L45.1,137.9L42.5,135.1L39.9,135.2L35.6,132.4L34.3,128.9L27.7,121.5L17.1,116.6L14.1,117.0L10.9,120.0L11.1,108.6L12.6,107.0L22.1,105.9L24.6,101.6L24.4,90.4L28.1,87.2L35.5,87.6L41.6,92.6L53.8,89.7L64.7,89.7L68.1,93.2L69.4,91.5L74.4,91.7L78.1,94.7L80.0,94.5L79.0,97.6L80.5,100.1L82.3,98.5L83.2,99.6L84.2,95.6L78.0,90.4L76.6,82.5L77.9,80.0L75.8,76.8L78.4,74.0L80.7,77.1L83.6,73.4L91.9,74.9L92.7,84.9L96.2,88.9L95.7,93.8L98.7,97.0L106.0,92.0L109.6,86.2L120.0,83.5L123.1,85.6L128.9,78.6L133.6,82.9L136.7,83.0L136.1,85.5L138.0,85.9L141.6,91.3L143.8,91.7L144.4,93.9L148.5,93.8L149.8,89.3L152.4,89.0L157.2,97.2L158.5,104.5L159.9,104.2L161.4,107.0L163.3,106.5L163.7,109.3L168.0,110.4L171.7,115.7L180.9,118.5L186.9,117.9L191.5,122.4L188.8,133.8L189.5,139.3L191.8,142.4L191.8,149.7L194.2,150.8L196.3,154.3L200.0,154.7L206.9,164.0L203.4,176.7L199.5,179.7L195.8,179.9L196.1,185.8L190.8,187.5L192.2,191.4L190.9,194.3L181.0,198.8ZM176.6,65.8L177.3,57.7L175.4,47.8L176.9,44.3L185.1,45.5L190.9,55.7L198.0,61.8L202.0,60.4L204.7,56.7L212.5,58.8L214.3,56.6L212.5,53.9L215.2,51.7L222.7,53.0L224.9,51.3L224.9,49.1L221.5,48.3L218.4,45.0L214.4,45.6L212.6,42.4L214.5,40.3L205.4,35.7L205.0,31.7L203.6,31.8L203.6,33.7L200.3,33.9L197.9,30.3L195.2,25.3L202.3,13.0L247.3,13.0L239.6,22.9L239.6,30.2L236.1,35.2L235.7,38.7L239.0,43.4L234.9,45.1L239.2,48.0L241.4,47.4L244.3,50.8L251.8,51.4L255.0,53.2L249.0,58.2L246.3,57.5L241.7,59.1L243.5,72.3L238.5,76.3L238.2,79.2L240.6,83.5L247.7,84.2L249.8,89.1L249.4,92.3L263.5,89.1L266.7,97.0L264.0,102.2L259.1,104.6L254.4,110.1L242.1,107.9L237.4,110.7L232.8,117.2L230.5,115.8L228.5,110.9L224.0,107.8L225.6,98.4L220.0,101.3L215.9,108.5L219.6,115.9L213.8,120.3L210.6,114.4L199.4,115.0L195.6,120.4L192.5,119.9L190.7,121.4L186.9,117.9L180.9,118.5L173.9,116.6L170.0,114.4L168.0,110.4L163.7,109.3L163.3,106.5L161.4,107.0L159.9,104.2L158.5,104.5L157.7,98.9L168.2,91.9L175.2,95.1L171.8,82.1L175.7,82.1L172.5,76.2L176.1,72.3L175.2,69.9L176.6,65.8ZM271.0,13.0L280.5,25.8L288.1,51.5L293.8,55.9L295.0,55.4L298.3,63.1L302.3,64.1L305.7,72.8L312.8,76.8L312.8,78.5L305.2,73.8L303.1,74.1L310.2,79.2L307.5,78.8L307.7,80.6L311.8,79.6L321.5,82.6L314.0,78.9L313.7,76.8L320.8,80.7L339.3,81.5L347.1,88.4L358.3,91.0L361.5,97.7L369.7,108.0L373.3,109.0L388.8,105.9L392.9,116.4L391.7,121.9L396.7,124.4L398.3,128.0L407.8,132.3L413.1,137.6L412.1,144.6L414.6,146.8L413.2,149.7L401.3,157.9L351.1,154.6L349.6,153.6L348.3,147.6L344.7,146.0L336.2,136.6L338.6,133.4L338.4,129.3L331.1,133.8L328.0,134.0L320.0,139.8L311.3,139.6L305.4,126.8L311.7,116.4L309.7,111.6L303.2,108.1L297.3,107.7L294.2,109.0L293.2,107.0L290.4,106.3L289.4,102.2L284.4,97.1L281.1,88.9L274.7,87.0L269.9,83.3L271.4,89.8L266.9,96.0L264.2,92.6L263.5,89.1L249.4,92.3L249.8,89.1L247.7,84.2L240.2,83.3L238.0,77.7L240.8,73.5L243.5,72.3L241.7,59.1L246.3,57.5L249.0,58.2L255.0,52.9L244.3,50.8L241.4,47.4L239.2,48.0L235.3,45.9L239.0,43.4L235.7,38.7L236.1,35.2L239.6,30.2L239.7,22.6L247.3,13.0L271.0,13.0ZM536.9,125.9L536.8,152.9L516.1,152.8L516.0,150.4L518.2,148.9L516.5,146.3L513.3,145.5L512.9,142.5L506.1,139.5L503.6,130.2L499.1,129.5L500.0,127.2L498.9,122.5L493.4,121.6L492.1,123.3L491.0,120.6L485.8,124.3L485.6,126.6L482.4,126.6L472.1,131.0L471.4,134.6L453.9,147.4L450.4,145.5L446.6,139.4L443.1,138.6L441.8,130.5L442.5,119.4L438.2,121.0L433.6,117.4L429.6,116.4L427.6,117.9L422.9,133.9L418.3,138.4L414.6,146.8L412.1,144.6L413.1,137.6L407.8,132.3L398.3,128.0L396.7,124.4L391.7,121.9L392.9,116.4L388.8,105.9L401.8,101.1L401.0,103.5L405.6,102.7L407.6,99.4L414.5,99.2L415.2,95.9L402.5,101.4L402.8,100.5L416.4,95.0L435.0,94.4L434.1,97.6L436.6,97.0L436.3,99.4L438.2,96.8L435.9,95.1L449.1,93.2L455.7,87.0L457.9,95.0L458.2,89.8L456.7,85.9L466.5,84.3L472.1,93.5L482.4,93.4L482.1,107.8L494.5,117.8L506.7,118.5L508.8,111.3L514.0,111.1L530.6,117.3L536.9,117.7L536.9,125.9ZM623.7,118.5L623.0,125.3L536.9,125.9L536.9,117.7L530.6,117.3L520.8,112.8L511.0,111.0L508.8,111.3L506.7,118.5L496.0,118.4L482.1,107.8L482.4,93.4L472.1,93.5L466.5,84.3L490.4,81.8L496.0,86.2L494.7,87.3L492.1,86.7L492.1,85.2L489.0,86.0L489.8,87.0L487.6,86.6L486.9,89.3L491.5,89.2L494.7,91.3L490.8,87.0L494.0,87.6L493.4,88.6L495.3,90.3L494.4,90.3L497.6,92.0L496.0,94.8L498.2,97.0L499.2,96.4L498.2,94.0L500.2,94.7L498.9,92.0L504.4,94.0L512.8,93.3L513.6,94.7L513.7,91.6L511.1,93.0L512.8,91.0L527.9,83.9L522.4,85.2L524.0,80.0L522.2,77.8L519.2,78.2L517.0,76.2L525.3,69.1L518.1,73.3L517.0,75.5L512.7,76.0L539.5,59.0L548.6,50.1L550.5,32.1L552.3,28.6L561.0,21.7L561.8,18.1L560.1,13.0L594.3,13.0L600.9,16.9L609.2,28.8L613.0,37.8L624.3,47.1L630.0,56.3L629.6,65.4L626.7,68.9L625.5,82.2L627.4,87.2L627.0,91.3L628.5,91.9L628.9,106.2L623.3,114.6L623.7,118.5ZM640.0,13.0L640.0,18.4L638.1,17.2L634.0,20.8L628.0,21.2L621.1,25.6L613.2,26.7L611.0,35.0L609.2,28.8L600.9,16.9L594.3,13.0L640.0,13.0ZM640.0,117.6L636.2,121.6L628.3,116.2L623.7,118.5L623.3,114.6L628.9,106.2L628.5,91.9L627.0,91.3L627.4,87.2L625.5,82.2L626.7,68.9L629.6,65.4L630.0,56.3L624.3,47.1L611.0,35.0L613.2,26.7L621.1,25.6L628.0,21.2L634.0,20.8L638.1,17.2L640.0,18.4L640.0,117.6ZM10.9,120.0L0.0,116.5L0.0,13.0L46.4,13.0L46.1,15.2L47.4,15.9L55.8,16.4L58.2,13.0L63.7,13.0L66.1,13.8L66.5,16.7L63.8,18.2L66.4,20.8L69.9,21.5L73.9,19.1L76.5,22.3L86.6,20.5L87.9,22.5L89.9,20.1L95.1,19.1L94.8,13.0L104.4,13.0L104.6,18.9L107.2,20.9L102.8,39.2L106.1,45.6L97.4,51.1L98.9,54.3L81.7,76.2L80.7,77.1L78.4,74.0L75.8,76.8L77.9,80.0L76.6,82.5L78.0,90.4L84.7,96.5L83.2,99.6L82.3,98.5L80.5,100.1L79.0,97.6L80.0,94.5L78.1,94.7L74.4,91.7L69.4,91.5L68.1,93.2L64.7,89.7L53.8,89.7L41.6,92.6L35.5,87.6L28.1,87.2L24.4,90.4L24.6,101.6L22.1,105.9L12.6,107.0L11.1,108.6L10.9,120.0ZM176.6,65.8L175.2,69.9L176.1,72.3L172.5,76.2L175.7,82.1L171.8,82.1L175.2,95.1L168.2,91.9L157.7,98.9L152.7,89.1L149.8,89.3L148.5,93.8L144.4,93.9L143.8,91.7L141.6,91.3L138.0,85.9L136.1,85.5L137.8,76.8L141.6,72.1L145.5,70.2L144.4,62.6L146.6,60.0L158.0,64.2L159.7,62.6L164.8,63.3L167.5,64.8L169.2,68.7L173.2,68.7L176.6,65.8ZM176.9,44.3L175.4,47.8L177.3,57.7L176.9,64.7L173.7,68.5L168.9,68.5L167.5,64.8L161.7,62.6L162.9,60.3L161.6,52.1L157.2,48.5L158.2,46.0L154.2,38.9L147.8,49.3L145.4,49.2L144.2,54.9L146.6,60.0L144.4,62.6L145.6,64.7L144.1,66.1L145.8,69.4L137.8,76.8L136.7,83.0L133.6,82.9L128.9,78.6L123.1,85.6L120.0,83.5L109.6,86.2L107.0,90.9L100.0,96.9L98.1,96.8L95.7,93.8L96.5,90.0L92.7,84.9L91.9,74.9L83.6,73.4L88.1,69.5L88.6,66.8L98.9,54.3L97.4,51.1L106.1,45.6L102.8,39.2L107.2,20.9L112.4,13.0L135.9,13.0L137.1,14.9L135.9,21.0L139.7,22.9L141.8,29.8L149.5,22.9L150.5,18.9L160.7,16.1L163.3,21.2L161.9,27.3L164.0,27.5L167.8,23.4L171.0,25.7L174.2,25.2L178.9,31.1L176.0,38.2L173.7,38.4L176.9,44.3ZM202.3,13.0L195.2,25.3L200.3,33.9L194.5,31.9L190.8,37.8L184.1,35.4L176.0,38.2L178.9,32.2L177.0,28.2L174.2,25.2L171.0,25.7L167.8,23.4L164.0,27.5L161.9,27.3L163.3,21.2L160.7,16.1L150.5,18.9L149.5,22.9L141.8,29.8L139.7,22.9L135.6,20.2L137.1,14.9L135.9,13.0L202.3,13.0ZM195.2,31.6L198.0,33.6L202.2,34.0L203.6,33.7L204.1,31.1L205.7,33.0L205.4,35.7L214.5,40.3L212.6,42.4L214.4,45.6L218.4,45.0L221.5,48.3L224.9,49.1L224.9,51.3L222.7,53.0L215.2,51.7L212.5,54.0L214.0,57.4L211.5,59.3L204.7,56.7L202.0,60.4L196.9,61.5L186.7,50.1L185.1,45.5L176.9,44.3L173.7,38.4L184.1,35.4L190.8,37.8L195.2,31.6ZM154.2,38.9L158.2,46.0L157.2,48.5L160.5,50.5L161.9,53.5L162.7,61.0L158.0,64.2L147.7,61.1L144.2,54.9L145.4,49.2L147.8,49.3L154.2,38.9ZM621.5,195.1L623.6,163.5L623.3,119.0L628.3,116.2L636.2,121.6L640.0,117.6L640.0,208.8L637.4,213.0L634.0,215.2L634.6,219.6L619.5,219.6L621.5,195.1ZM613.6,292.2L613.9,289.3L619.0,284.5L623.0,284.1L623.8,277.9L619.7,271.0L622.6,265.9L622.5,261.4L631.8,256.6L640.0,250.2L640.0,307.7L638.2,307.7L635.0,302.8L632.2,303.3L629.0,296.8L626.1,295.7L625.5,293.2L623.3,295.4L613.6,292.2ZM578.9,325.9L578.5,320.3L582.4,315.8L591.3,309.8L595.4,310.8L598.1,304.3L605.9,301.3L602.4,296.5L603.8,292.4L605.1,293.9L611.9,290.8L623.3,295.4L625.5,293.2L626.1,295.7L629.0,296.8L632.2,303.3L635.0,302.8L638.2,307.7L640.0,307.7L640.0,347.0L635.0,347.0L615.3,337.7L592.6,335.9L590.6,332.0L578.9,325.9Z';
const FRONTERA_GT_D = 'M504.5,131.6L506.1,139.5L512.9,142.5L513.3,145.5L516.5,146.3L518.2,148.9L516.0,150.4L515.6,153.6L518.9,154.8L519.3,155.9L523.3,156.4L524.3,159.2L525.7,159.7L528.4,163.9L530.5,164.1L533.9,169.8L536.8,171.4L537.1,170.1L538.6,170.2L537.9,171.4L540.3,173.3L546.0,174.8L545.9,175.7L548.9,177.7L552.1,182.3L552.8,184.1L552.1,185.6L553.7,185.3L553.0,188.4L554.7,189.5L553.7,190.6L557.9,190.3L558.5,191.8L560.1,191.4L561.1,193.2L564.9,193.8L565.7,196.3L563.8,196.4L564.5,198.1L562.6,199.2L564.0,200.2L563.1,200.1L563.4,201.4L561.9,201.7L563.1,202.8L562.0,203.5L561.8,205.1L563.5,206.4L562.4,206.8L563.0,207.7L562.1,209.5L563.1,209.1L561.6,210.8L501.7,211.4L479.5,250.2L479.8,251.9L485.9,259.9L484.5,262.6L482.2,263.7L482.1,268.4L480.4,271.6L481.8,279.1L478.8,285.7';
const LIMITE_OAX_CHP_D = 'M401.3,157.9L401.5,164.7L400.3,164.4L399.8,165.2L399.5,171.1L393.3,175.1L393.4,182.8L389.4,189.4L393.4,199.5L391.8,207.5';
const MESO_D = 'M478.8,285.7L481.8,279.1L480.4,271.6L482.1,268.4L482.2,263.7L484.5,262.6L485.9,259.9L479.8,251.9L479.5,250.2L501.7,211.4L561.6,210.8L563.1,209.1L562.1,209.5L563.0,207.7L562.4,206.8L563.5,206.4L561.8,205.1L562.0,203.5L563.1,202.8L561.9,201.7L563.4,201.4L563.1,200.1L564.0,200.2L562.6,199.2L564.5,198.1L563.8,196.4L565.7,196.3L564.9,193.8L561.1,193.2L560.1,191.4L558.5,191.8L557.9,190.3L553.7,190.6L554.7,189.5L553.0,188.4L553.7,185.3L552.1,185.6L552.8,184.1L552.1,182.3L548.9,177.7L545.9,175.7L546.0,174.8L540.3,173.3L537.9,171.4L538.6,170.2L537.1,170.1L536.8,171.4L533.9,169.8L530.5,164.1L528.4,163.9L525.7,159.7L524.3,159.2L523.3,156.4L519.3,155.9L518.9,154.8L515.6,153.6L516.0,150.4L518.2,148.9L516.5,146.3L513.3,145.5L512.9,142.5L506.1,139.5L504.5,131.6L640.0,118.6L640.0,347.0L541.2,347.0L478.8,285.7Z';

const INDICADORES: Record<Indicador, { nombre: string; corto: string; valores: { oaxaca: number; chiapas: number }; fuente: string }> = {
  pobreza: { nombre: 'Pobreza multidimensional', corto: 'Pobreza', valores: { oaxaca: 51.6, chiapas: 66.0 }, fuente: 'INEGI, pobreza multidimensional 2024' },
  extrema: { nombre: 'Pobreza extrema', corto: 'Pobreza extrema', valores: { oaxaca: 16.3, chiapas: 27.1 }, fuente: 'INEGI, pobreza extrema 2024' },
  inseguridad: { nombre: 'Inseguridad alimentaria moderada + severa', corto: 'Inseg. alimentaria', valores: { oaxaca: 26.9, chiapas: 31.1 }, fuente: 'ENSANUT Continua 2020–2024' },
};

const lerpColor = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const pc = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return `rgb(${pc[0]}, ${pc[1]}, ${pc[2]})`;
};
const colorFor = (v: number) => lerpColor('#DCE8D5', '#183D2B', Math.min(1, Math.max(0, (v - 10) / 60)));
const textoClaro = (v: number) => (v - 10) / 60 > 0.5;

export const TerritorialMapSvg: React.FC<TerritorialMapSvgProps> = ({ compact = false }) => {
  const [selectedZone, setSelectedZone] = useState<Zona>('oaxaca');
  const [vista, setVista] = useState<Vista>('territorio');
  const [indicador, setIndicador] = useState<Indicador>('pobreza');

  const zoneDetails = {
    oaxaca: {
      title: 'Oaxaca, México — Territorio Operativo Directo (10 comunidades Año 1)',
      badge: 'Ámbito Nacional · Entidad Federativa',
      metrics: [
        'Pobreza multidimensional (2024): 51.6% (INEGI 2025)',
        'Carencia en servicios básicos de vivienda: 46.7% (INEGI 2025)',
        'Pobreza en población indígena: 71.3% (+12.8 pts sobre promedio estatal, Finanzas Oaxaca 2025)',
        'Contraparte estatal identificada: SEFADER Oaxaca (E9)',
      ],
      note: 'La colindancia Oaxaca–Chiapas es interterritorial dentro de México, no una frontera internacional (Correcciones 1 y 2).',
    },
    chiapas: {
      title: 'Chiapas, México — Territorio Operativo Directo (10 comunidades Año 1)',
      badge: 'Ámbito Nacional · Entidad Federativa',
      metrics: [
        'Pobreza multidimensional (2024): 66.0% (INEGI 2025)',
        'Carencia en servicios básicos de vivienda: 48.6% (INEGI 2025)',
        'Meta Año 1: 10 comunidades iniciales (expansión condicionada Año 2 hasta 30 totales)',
        'Contrapartes estatales equivalentes a SEFADER: Pendiente de diagnóstico actualizado (E9)',
      ],
      note: 'Toda afirmación sobre dinámicas con Guatemala requiere evidencia documental específica (flujos, cuencas, comercio) no demostrada aún (E8).',
    },
    mesoamerica: {
      title: 'Mesoamérica / Centroamérica — Marco Regional de Aprendizaje (NO operativo)',
      badge: 'Contexto Comparativo y Cooperación Potencial',
      metrics: [
        '74% de países de ALC con alta exposición a fenómenos climáticos extremos (FAO 2025a · solo contexto regional)',
        '52% de países de la región con vulnerabilidad climática sobre subalimentación (FAO 2024 · solo contexto regional)',
        'Redes de referencia: FAO, SICA (Corredor Seco), AMEXCID, Groundswell International',
        'Regla de uso: Prohibido extrapolar promedios regionales de FAO como datos locales de Oaxaca y Chiapas (Corrección 4)',
      ],
      note: 'Mesoamérica conserva valor para transferencia de prácticas y aprendizaje comparado, nunca como territorio de ejecución directa automática (Corrección 3 y 5).',
    },
  };

  const active = zoneDetails[selectedZone];
  const ind = INDICADORES[indicador];
  const esInd = vista === 'indicadores';
  const fillOaxaca = esInd ? colorFor(ind.valores.oaxaca) : selectedZone === 'oaxaca' ? '#183D2B' : '#2E6B45';
  const fillChiapas = esInd ? colorFor(ind.valores.chiapas) : selectedZone === 'chiapas' ? '#183D2B' : '#2E6B45';
  const txtOaxaca = esInd ? (textoClaro(ind.valores.oaxaca) ? '#FFFFFF' : '#183D2B') : '#FFFFFF';
  const txtChiapas = esInd ? (textoClaro(ind.valores.chiapas) ? '#FFFFFF' : '#183D2B') : '#FFFFFF';
  const subOaxaca = esInd ? (textoClaro(ind.valores.oaxaca) ? '#DDEBD6' : '#3D4A40') : '#DDEBD6';
  const subChiapas = esInd ? (textoClaro(ind.valores.chiapas) ? '#DDEBD6' : '#3D4A40') : '#DDEBD6';

  return (
    <div className="bg-white border border-[#D8D3C4] rounded-lg p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#E8E3D5]">
        <div>
          <h3 className="text-sm font-semibold text-[#183D2B] flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#2E6B45]" />
            Delimitación Territorial Corregida (ABP 1 Entregable 8 · Correcciones 1–5)
          </h3>
          <DetailFold title="Delimitación territorial" subtitle="Territorio operativo nacional vs. marco regional · Toca para leer el detalle"><p className="text-xs text-[#5A655E] mt-0.5">
            Separación estricta entre territorio operativo nacional (Oaxaca y Chiapas) y marco regional de aprendizaje (Mesoamérica).
          </p></DetailFold>
        </div>
        <div className="flex items-center gap-1.5">
          {(['oaxaca', 'chiapas', 'mesoamerica'] as const).map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setSelectedZone(z)}
              className={`px-2.5 py-1 text-xs font-medium rounded border transition-colors ${
                selectedZone === z
                  ? 'bg-[#183D2B] text-white border-[#183D2B]'
                  : 'bg-[#F5F2E8] text-[#333B37] border-[#D8D3C4] hover:bg-[#EAE4D3]'
              }`}
            >
              {z === 'oaxaca' ? 'Oaxaca (MX)' : z === 'chiapas' ? 'Chiapas (MX)' : 'Mesoamérica (Marco)'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 mb-4">
        <span className="text-xs font-medium text-[#5A655E] mr-1">Vista del mapa:</span>
        {(['territorio', 'indicadores'] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setVista(v)}
            className={`px-2.5 py-1 text-xs font-medium rounded border transition-colors ${
              vista === v
                ? 'bg-[#2E6B45] text-white border-[#2E6B45]'
                : 'bg-white text-[#333B37] border-[#D8D3C4] hover:bg-[#F5F2E8]'
            }`}
          >
            {v === 'territorio' ? 'Territorio' : 'Indicadores (coroplético)'}
          </button>
        ))}
        {esInd && (['pobreza', 'extrema', 'inseguridad'] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setIndicador(k)}
            className={`px-2.5 py-1 text-xs font-medium rounded border transition-colors ${
              indicador === k
                ? 'bg-[#183D2B] text-white border-[#183D2B]'
                : 'bg-white text-[#333B37] border-[#D8D3C4] hover:bg-[#F5F2E8]'
            }`}
          >
            {INDICADORES[k].corto}
          </button>
        ))}
      </div>

      <div className={`grid gap-5 ${compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'}`}>
        <div className={compact ? '' : 'lg:col-span-7'}>
          <div className="bg-[#F5F2E8] border border-[#D8D3C4] rounded-md p-3">
            <svg viewBox="0 0 640 360" className="w-full h-auto" role="img" aria-label="Mapa territorial de Oaxaca y Chiapas, México, y Mesoamérica como marco regional">
              <defs>
                <linearGradient id="tm-agua" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#DCEEF7" />
                  <stop offset="100%" stopColor="#A9CFE8" />
                </linearGradient>
                <clipPath id="tm-marco"><rect x="0" y="0" width="640" height="360" rx="6" /></clipPath>
              </defs>
              <g clipPath="url(#tm-marco)">
                <rect x="0" y="0" width="640" height="360" fill="url(#tm-agua)" />
                {[18.8, 112.9, 207.1, 301.2, 395.3, 489.4, 583.5].map((x) => (<line key={`v${x}`} x1={x} y1="0" x2={x} y2="360" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />))}
                {[312.7, 214.4, 116.1, 17.9].map((y) => (<line key={`h${y}`} x1="0" y1={y} x2="640" y2={y} stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" />))}
                <path d={CONTEXTO_D} fill="#E9E7DC" stroke="#B9BFAE" strokeWidth="0.8" />
                <path d={GUATEMALA_D} fill="#DCE6EF" stroke="#7C93A8" strokeWidth="1.1" />
                <text x="118" y="136" fontSize="10" fill="#68736C" fontWeight="600" textAnchor="middle">Guerrero</text>
                <text x="212" y="65" fontSize="10" fill="#68736C" fontWeight="600" textAnchor="middle">Puebla</text>
                <text x="273" y="72" fontSize="10" fill="#68736C" fontWeight="600" textAnchor="middle">Veracruz</text>
                <text x="457" y="114" fontSize="10" fill="#68736C" fontWeight="600" textAnchor="middle">Tabasco</text>
                <text x="578" y="56" fontSize="10" fill="#68736C" fontWeight="600" textAnchor="middle" stroke="#F5F2E8" strokeWidth="3" strokeLinejoin="round" paintOrder="stroke">Campeche</text>
                <text x="558" y="261" fontSize="10" fill="#4A6076" fontWeight="600" textAnchor="middle">Guatemala</text>
                <text x="99" y="296" fontSize="11" fill="#4A7CA5" fontStyle="italic" textAnchor="middle">Océano Pacífico</text>
                <text x="503" y="34" fontSize="11" fill="#4A7CA5" fontStyle="italic" textAnchor="middle" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" paintOrder="stroke">Golfo de México</text>
                <g onClick={() => setSelectedZone('oaxaca')} className="cursor-pointer">
                  <path d={OAXACA_D} fill={fillOaxaca} stroke="#FFFFFF" strokeWidth={selectedZone === 'oaxaca' ? 3 : 2} />
                  <text x="275" y="132" fontSize="13" fill={txtOaxaca} fontWeight="700" textAnchor="middle">OAXACA</text>
                  <text x="268" y="147" fontSize="10" fill={subOaxaca} fontFamily="monospace" textAnchor="middle" stroke={txtOaxaca === '#FFFFFF' ? '#183D2B' : '#FFFFFF'} strokeWidth="3.5" strokeLinejoin="round" paintOrder="stroke">{esInd ? `${ind.valores.oaxaca}%` : '51.6% pobreza'}</text>
                  <circle cx="267" cy="162" r="3" fill="#FFFFFF" stroke="#183D2B" strokeWidth="1.2" />
                  <text x="267" y="178" fontSize="9" fill={txtOaxaca} textAnchor="middle" stroke={txtOaxaca === '#FFFFFF' ? '#183D2B' : '#FFFFFF'} strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">Oaxaca de Juárez</text>
                </g>
                <g onClick={() => setSelectedZone('chiapas')} className="cursor-pointer">
                  <path d={CHIAPAS_D} fill={fillChiapas} stroke="#FFFFFF" strokeWidth={selectedZone === 'chiapas' ? 3 : 2} />
                  <text x="455" y="202" fontSize="13" fill={txtChiapas} fontWeight="700" textAnchor="middle">CHIAPAS</text>
                  <text x="455" y="217" fontSize="10" fill={subChiapas} fontFamily="monospace" textAnchor="middle" stroke={txtChiapas === '#FFFFFF' ? '#183D2B' : '#FFFFFF'} strokeWidth="3.5" strokeLinejoin="round" paintOrder="stroke">{esInd ? `${ind.valores.chiapas}%` : '66.0% pobreza'}</text>
                  <circle cx="437" cy="177" r="3" fill="#FFFFFF" stroke="#183D2B" strokeWidth="1.2" />
                  <text x="442" y="180" fontSize="8.5" fill={txtChiapas} stroke={txtChiapas === '#FFFFFF' ? '#183D2B' : '#FFFFFF'} strokeWidth="3" strokeLinejoin="round" paintOrder="stroke">Tuxtla Gutiérrez</text>
                </g>
                <path d={LIMITE_OAX_CHP_D} fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="5 3" />
                <path d={FRONTERA_GT_D} fill="none" stroke="#C94C4C" strokeWidth="2.5" strokeDasharray="6 4" />
                <g onClick={() => setSelectedZone('mesoamerica')} className="cursor-pointer">
                  <path d={MESO_D} fill={selectedZone === 'mesoamerica' ? 'rgba(214,196,155,0.45)' : 'rgba(234,228,211,0.18)'} stroke="#8C7B56" strokeWidth="1.5" strokeDasharray="4 3" />
                  <text x="576" y="170" fontSize="12" fill="#4A4230" fontWeight="700" textAnchor="middle" stroke="#F5F2E8" strokeWidth="3.5" strokeLinejoin="round" paintOrder="stroke">MESOAMÉRICA</text>
                  <text x="576" y="186" fontSize="9.5" fill="#5E543D" textAnchor="middle" stroke="#F5F2E8" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke">Solo marco regional</text>
                  <text x="576" y="200" fontSize="9.5" fill="#5E543D" textAnchor="middle" stroke="#F5F2E8" strokeWidth="5" strokeLinejoin="round" paintOrder="stroke">de aprendizaje</text>
                </g>
                <text x="527" y="331" fontSize="10" fill="#C94C4C" fontWeight="700" textAnchor="middle">Frontera MX–GT (internacional)</text>
                <line x1="410" y1="70" x2="398" y2="173" stroke="#183D2B" strokeWidth="1" strokeDasharray="2 2" />
                <circle cx="398" cy="173" r="2.5" fill="#183D2B" />
                <rect x="325" y="50" width="210" height="20" rx="3" fill="#FFFFFF" stroke="#183D2B" strokeWidth="1" />
                <text x="430" y="64" fontSize="9.5" fill="#183D2B" fontWeight="600" textAnchor="middle">Límite estatal MX — NO internacional</text>
                <rect x="14" y="10" width="300" height="24" rx="4" fill="#FFFFFF" fillOpacity="0.88" />
                <text x="24" y="26" fontSize="12" fill="#183D2B" fontWeight="700">Mapa territorial — Oaxaca y Chiapas, México</text>
                <text x="612" y="16" fontSize="12" fill="#183D2B" fontWeight="700" textAnchor="middle">N</text>
                <circle cx="612" cy="32" r="13" fill="#FFFFFF" stroke="#183D2B" strokeWidth="1.2" />
                <polygon points="612,22 617,40 612,35 607,40" fill="#183D2B" />
                <text x="24" y="320" fontSize="9" fill="#33526B">0</text>
                <text x="68.4" y="320" fontSize="9" fill="#33526B" textAnchor="middle">100 km</text>
                <text x="112.8" y="320" fontSize="9" fill="#33526B" textAnchor="middle">200 km</text>
                <rect x="24" y="324" width="44.4" height="7" fill="#183D2B" />
                <rect x="68.4" y="324" width="44.4" height="7" fill="#FFFFFF" stroke="#183D2B" strokeWidth="1" />
                <text x="120" y="331" fontSize="9" fill="#33526B">Escala aproximada</text>
              </g>
            </svg>
          </div>
          <div className="mt-3 rounded-md border border-[#D8D3C4] bg-white p-3 text-xs text-[#333B37] space-y-2">
            {esInd ? (
              <>
                <p className="font-semibold text-[#183D2B]">{ind.nombre} — {ind.fuente}</p>
                <div className="flex items-center gap-2">
                  <span>Menor</span>
                  <div className="h-3 flex-1 rounded-full" style={{ background: 'linear-gradient(to right, #DCE8D5, #183D2B)' }} />
                  <span>Mayor</span>
                </div>
                <p>Oaxaca: <strong>{ind.valores.oaxaca}%</strong> · Chiapas: <strong>{ind.valores.chiapas}%</strong>. Toca un estado para ver su ficha.</p>
              </>
            ) : (
              <>
                <p className="flex items-center gap-2"><span className="inline-block w-3 h-3 rounded-sm bg-[#2E6B45] shrink-0" /> Territorio operativo directo (Oaxaca y Chiapas, México)</p>
                <p className="flex items-center gap-2"><span className="inline-block w-3 h-3 rounded-sm bg-[#EAE4D3] border border-[#8C7B56] shrink-0" /> Mesoamérica: solo marco regional de aprendizaje, sin ejecución directa</p>
                <p className="flex items-center gap-2"><span className="inline-block w-8 border-t-2 border-dashed border-[#183D2B] shrink-0" /> Límite estatal MX — NO internacional (Oaxaca–Chiapas)</p>
                <p className="flex items-center gap-2"><span className="inline-block w-8 border-t-2 border-dashed border-[#C94C4C] shrink-0" /> Frontera internacional MX–GT (sin evidencia de flujo operativo)</p>
              </>
            )}
            <p className="rounded bg-amber-50 border border-amber-200 p-2 text-amber-900">Contornos estatales reales simplificados (Natural Earth): las 30 comunidades exactas están por confirmar (la propuesta aprobada no las nombra).</p>
            <p className="text-[11px] text-[#5A655E]">Fuente: INEGI, pobreza multidimensional y extrema 2024; ENSANUT Continua 2020–2024, inseguridad alimentaria. Contornos: Natural Earth (admin-1/admin-0, 10m), simplificados; no sustituyen cartografía oficial del INEGI.</p>
          </div>
        </div>

        <div className={compact ? '' : 'lg:col-span-5 flex flex-col justify-between'}>
          <div className="bg-[#FBF9F4] rounded-md p-4 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#2E6B45] font-semibold">
              {active.badge}
            </div>
            <h4 className="text-sm font-bold text-[#183D2B]">{active.title}</h4>
            <ul className="space-y-2 text-xs text-[#333B37]">
              {active.metrics.map((m, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1 w-1.5 h-1.5 rounded-sm bg-[#2E6B45] shrink-0" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 border-t border-[#E6E0D0] flex items-start gap-2 text-xs text-[#5A655E]">
              {selectedZone === 'mesoamerica' ? (
                <ShieldAlert className="w-4 h-4 text-[#E89B38] shrink-0 mt-0.5" />
              ) : (
                <Info className="w-4 h-4 text-[#2E6B45] shrink-0 mt-0.5" />
              )}
              <DetailFold title="Nota de la zona" subtitle={`Detalle de ${active.title} · Toca para leer el detalle`}><span>{active.note}</span></DetailFold>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
